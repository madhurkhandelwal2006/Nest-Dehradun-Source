export const propertyTypes = ["PG", "Hostel", "Flat"] as const;
export type PropertyType = typeof propertyTypes[number];
export type Property = {
  _id: string; title: string; locality: string; type: PropertyType; rent: number;
  amenities: string[]; availability: string; imageUrl?: string; description: string;
  createdAt?: string;
};
