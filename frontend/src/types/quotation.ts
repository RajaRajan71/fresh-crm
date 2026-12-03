export interface Quotation {
  id: number;
  lead_id?: number;
  property_id?: number;
  project_id?: number;
  quotation_number?: string;
  amount?: number;
  status?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateQuotationRequest {
  lead_id: number;
  property_id: number;
}