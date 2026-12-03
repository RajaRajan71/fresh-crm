
import { apiRequest } from "./api";

import type {
  RealEstateProject,
  PropertyInventory,
  PropertyType,
} from "../types/property";

export interface ProjectsResponse {
  total: number;
  projects: RealEstateProject[];
}

export interface InventoryResponse {
  project_id: number;
  total: number;
  properties: PropertyInventory[];
}

export interface PropertySearchParams {
  property_type?: PropertyType;
  min_budget?: number;
  max_budget?: number;
  min_area?: number;
  max_area?: number;
  bhk?: number;
  location?: string;
  district?: string;
  districts?: string[];
}

export interface PropertySearchResult {
  property: PropertyInventory;
  project: RealEstateProject;
}

export interface PropertySearchResponse {
  total: number;
  results: PropertySearchResult[];
}

export const propertiesService = {
  async getProjects(): Promise<ProjectsResponse> {
    return apiRequest<ProjectsResponse>(
      "/api/v1/properties/projects"
    );
  },

  async getProjectsByType(
    propertyType: PropertyType
  ): Promise<ProjectsResponse> {
    return apiRequest<ProjectsResponse>(
      `/api/v1/properties/projects/type/${propertyType}`
    );
  },

  async getProjectInventory(
    projectId: number
  ): Promise<InventoryResponse> {
    return apiRequest<InventoryResponse>(
      `/api/v1/properties/projects/${projectId}/inventory`
    );
  },

  async getProperty(
    propertyId: number
  ): Promise<PropertyInventory> {
    return apiRequest<PropertyInventory>(
      `/api/v1/properties/inventory/${propertyId}`
    );
  },

  async searchProperties(
    filters: PropertySearchParams
  ): Promise<PropertySearchResponse> {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        return;
      }

      if (Array.isArray(value)) {
        value.forEach((item) => params.append(key, item));
      } else {
        params.append(key, String(value));
      }
    });

    const query = params.toString();

    return apiRequest<PropertySearchResponse>(
      `/api/v1/properties/search${query ? `?${query}` : ""}`
    );
  },
};
