export type InclusionCategory = "FOOD" | "TRANSPORT" | "TAX" | "FEES" | "OTHER";

export interface ProductPhoto {
    id: string;
    photo1: string;
    photo2: string;
    photo3: string;
    photo4: string | null;
    productId: string;
    createdAt: Date | string;
    updatedAt: Date | string;
}

export interface ProductItineraryDay {
    id: string;
    dayNumber: number;
    image: string | null;
    description: string;
    productId: string;
}

export interface ProductDeparture {
    id: string;
    startDate: Date | string;
    endDate: Date | string;
    totalSeats: number;
    availableSeats: number;
    productId: string;
}

export interface ProductInclusion {
    id: string;
    category: InclusionCategory;
    title: string;
    description: string;
    productId: string;
}

export interface ProductStateRelation {
    productId: string;
    stateId: string;
    order: number;
    isPrimary: boolean;
    state: {
        id: string;
        name: string;
        slug: string;
        image: string | null;
    };
}

export interface ProductCityRelation {
    productId: string;
    cityId: string;
    order: number;
    isPrimary: boolean;
    city: {
        id: string;
        name: string;
        slug: string;
        image: string | null;
        stateId: string;
    };
}

export interface ProductTouristSpotRelation {
    productId: string;
    touristSpotId: string;
    order: number;
    touristSpot: {
        id: string;
        name: string;
        slug: string;
        image: string | null;
        cityId: string;
    };
}

// Prisma-shaped product model; decimal and date values use their frontend representations.
export interface Product {
    id: string;
    title: string;
    subtitle: string | null;
    description: string;
    heroImage: string;
    durationDays: number;
    packagePrice: number;
    offerPrice: number | null;
    isQuickGetaway: boolean;
    itineraryDays: ProductItineraryDay[];
    departures: ProductDeparture[];
    inclusions: ProductInclusion[];
    gallery: ProductPhoto | null;
    states: ProductStateRelation[];
    cities: ProductCityRelation[];
    touristSpots: ProductTouristSpotRelation[];
    createdAt: Date | string;
    updatedAt: Date | string;
}

export interface ProductListLocation {
    id: string;
    name: string;
    slug: string;
    isPrimary: boolean;
}

// Shape returned by product list endpoints, including their light location data.
export interface ProductCardFields {
    id: string;
    title: string;
    subtitle: string | null;
    heroImage: string;
    durationDays: number;
    packagePrice: number;
    offerPrice: number | null;
    isQuickGetaway: boolean;
    images: string[];
}

export interface ProductListItem extends ProductCardFields {
    states: ProductListLocation[];
    cities: ProductListLocation[];
    createdAt: string;
    updatedAt: string;
}

export type ProductSearchItem = ProductCardFields;

export interface ProductDetailLocation {
    id: string;
    name: string;
    slug: string;
    image: string | null;
    order: number;
}

export interface ProductDetail extends Omit<
    Product,
    | "gallery"
    | "itineraryDays"
    | "departures"
    | "inclusions"
    | "states"
    | "cities"
    | "touristSpots"
    | "createdAt"
    | "updatedAt"
> {
    createdAt: string;
    updatedAt: string;
    images: string[];
    itineraryDays: ProductItineraryDay[];
    departures: (Omit<ProductDeparture, "startDate" | "endDate"> & {
        startDate: string;
        endDate: string;
    })[];
    inclusions: ProductInclusion[];
    states: (ProductDetailLocation & { isPrimary: boolean })[];
    cities: (ProductDetailLocation & { stateId: string; isPrimary: boolean })[];
    touristSpots: (ProductDetailLocation & { cityId: string })[];
}
