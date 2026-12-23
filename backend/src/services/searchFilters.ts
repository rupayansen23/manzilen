// Pure helpers for product search: no DB access here, so they are easy to test.
// The Prisma filters rely only on relations that already exist in schema.prisma
// (ProductState / ProductCity / ProductTouristSpot and DepartureDate).

export type LocationType = "state" | "city" | "spot";

// ---------------------------------------------------------------------------
// Location filter
// ---------------------------------------------------------------------------
// State -> the state itself + its cities + the spots of those cities
// City  -> the city itself + its spots
// Spot  -> only that spot
// Filtering Product through its relations means a product linked to several
// matching places is still returned once (no join rows, so no duplicates).
export function locationWhere(type: LocationType, id: string) {
    switch (type) {
        case "state":
            return {
                OR: [
                    { states: { some: { stateId: id } } },
                    { cities: { some: { city: { stateId: id } } } },
                    { touristSpots: { some: { touristSpot: { city: { stateId: id } } } } },
                ],
            };
        case "city":
            return {
                OR: [
                    { cities: { some: { cityId: id } } },
                    { touristSpots: { some: { touristSpot: { cityId: id } } } },
                ],
            };
        case "spot":
            return { touristSpots: { some: { touristSpotId: id } } };
    }
}

// ---------------------------------------------------------------------------
// Date filter
// ---------------------------------------------------------------------------
// A trip matches when at least one of its departures STARTS inside the range.
// (A Dec 28 -> Jan 4 trip therefore shows up for "December".)
export interface DateRange {
    from?: Date | undefined;
    to?: Date | undefined;
}

export type ParsedDates =
    | { ok: true; range: DateRange | null; from: string | null; to: string | null }
    | { ok: false; message: string };

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/;

function parseDay(s: string, endOfDay: boolean): Date | null {
    if (!DAY.test(s)) return null;
    const d = new Date(`${s}T00:00:00.000Z`);
    // Rejects things like 2026-02-31, which Date would silently roll over
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s) return null;
    if (endOfDay) d.setUTCHours(23, 59, 59, 999);
    return d;
}

function read(v: unknown): { value?: string; bad?: true } {
    if (v === undefined || v === "") return {};
    if (typeof v !== "string") return { bad: true };
    const t = v.trim();
    return t ? { value: t } : {};
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

// Accepts either ?from=YYYY-MM-DD&to=YYYY-MM-DD (either may be omitted)
// or ?when=YYYY-MM (what the existing month input produces).
// from/to win if both styles are sent. No date params -> no date filtering.
export function parseSearchDates(q: { from?: unknown; to?: unknown; when?: unknown }): ParsedDates {
    const from = read(q.from);
    const to = read(q.to);
    const when = read(q.when);

    if (from.bad || to.bad || when.bad) {
        return { ok: false, message: "Date parameters must be single values." };
    }

    if (from.value || to.value) {
        let fromDate: Date | undefined;
        let toDate: Date | undefined;
        if (from.value) {
            const d = parseDay(from.value, false);
            if (!d) return { ok: false, message: "from must be a valid date in YYYY-MM-DD format." };
            fromDate = d;
        }
        if (to.value) {
            const d = parseDay(to.value, true);
            if (!d) return { ok: false, message: "to must be a valid date in YYYY-MM-DD format." };
            toDate = d;
        }
        if (fromDate && toDate && fromDate > toDate) {
            return { ok: false, message: "from must not be after to." };
        }
        return {
            ok: true,
            range: { from: fromDate, to: toDate },
            from: fromDate ? iso(fromDate) : null,
            to: toDate ? iso(toDate) : null,
        };
    }

    if (when.value) {
        const m = MONTH.exec(when.value);
        if (!m) return { ok: false, message: "when must be in YYYY-MM format." };
        const year = Number(m[1]);
        const month = Number(m[2]);
        const fromDate = new Date(Date.UTC(year, month - 1, 1));
        const toDate = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)); // last day of month
        return { ok: true, range: { from: fromDate, to: toDate }, from: iso(fromDate), to: iso(toDate) };
    }

    return { ok: true, range: null, from: null, to: null };
}

export function departureWhere(range: DateRange) {
    return {
        departures: {
            some: {
                startDate: {
                    ...(range.from && { gte: range.from }),
                    ...(range.to && { lte: range.to }),
                },
            },
        },
    };
}
