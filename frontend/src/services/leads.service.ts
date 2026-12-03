
import { apiRequest } from "./api";

import type {
  Lead,
  LeadsResponse,
  LeadStatus,
  UpdateLeadStatusRequest,
} from "../types/lead";

export const leadsService = {
  async getAll(): Promise<LeadsResponse> {
    return apiRequest<LeadsResponse>("/api/v1/leads/");
  },

  async getById(customerId: number): Promise<Lead> {
    return apiRequest<Lead>(
      `/api/v1/leads/${customerId}`
    );
  },

  async getByStatus(status: LeadStatus): Promise<Lead[]> {
    return apiRequest<Lead[]>(
      `/api/v1/leads/status/${status}`
    );
  },

  async updateStatus(
    customerId: number,
    status: LeadStatus
  ): Promise<unknown> {
    const payload: UpdateLeadStatusRequest = { status };

    return apiRequest(
      `/api/v1/leads/${customerId}/status`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      }
    );
  },
};
