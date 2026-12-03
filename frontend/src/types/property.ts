
export type PropertyType =
  | "RESIDENTIAL_PLOTS"
  | "APARTMENTS"
  | "VILLAS"
  | "INDIVIDUAL_HOUSES"
  | "COMMERCIAL";

export interface RealEstateProject {
  id: number;
  project_name: string;
  project_type: string;
  district: string | null;
  location: string;
  area_locality: string | null;
  description: string | null;
  starting_price: number;
  photo_urls: string[] | null;
  is_demo: boolean;
  status: string;
  created_at: string;
}

export interface PropertyInventory {
  id: number;
  project_id: number | null;
  property_name: string;
  property_type: string;
  area_sqft: number | null;
  bhk: number | null;
  price: number;
  rate_per_sqft: number | null;
  photo_urls: string[] | null;
  availability_status: string;
  description: string | null;
  broker_name: string | null;
  broker_phone: string | null;
  property_address: string | null;
  map_location_url: string | null;
  created_at: string;
}

export interface SiteVisitBooking {
  id: number;
  lead_id: number;
  property_id: number;
  customer_id: string;
  preferred_visit_at: string;
  booking_status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}
