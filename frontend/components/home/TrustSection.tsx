import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trustPoints } from "@/data/data";

export default function TrustSection() {
  return (
    <section id="trust" className="bg-[#f5f7f4] px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#10302a] sm:text-5xl">
            Book with confidence
          </h2>
          <p className="mt-4 text-neutral-600">Every trip is run by people we know and every stay is visited before it is listed.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((t) => (
            <Card key={t.title} className="gap-3 rounded-3xl border-0 bg-white py-7 shadow-sm ring-1 ring-black/5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1">
              <CardHeader className="gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-[#10302a] text-3xl" aria-hidden="true">
                  {t.icon}
                </span>
                <CardTitle className="text-lg font-bold text-[#10302a]">{t.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{t.text}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-3xl text-center text-sm leading-7 text-neutral-500">
          India is a country that rewards the slow traveller. From the high passes of Ladakh to the
          ruined boulder cities of Hampi, from Rajasthan&apos;s golden forts to the misty valleys of
          Arunachal, every region has its own rhythm. Manzilein pairs small-group departures with
          hosts who actually live where you stay, so you eat what locals eat, walk where locals walk
          and come home with stories instead of a checklist. Pick a plan, pick a date, and let us
          handle the rest.
        </p>
      </div>
    </section>
  );
}