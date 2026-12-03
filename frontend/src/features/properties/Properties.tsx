
import { useEffect, useMemo, useState } from "react";
import {
  propertiesService,
} from "../../services/properties.service";

import type {
  RealEstateProject,
  PropertyInventory,
  PropertyType,
} from "../../types/property";

const categories: {
  label: string;
  value: PropertyType | "ALL";
  icon: string;
}[] = [
  { label: "All Properties", value: "ALL", icon: "🏡" },
  { label: "Residential Plots", value: "RESIDENTIAL_PLOTS", icon: "🌳" },
  { label: "Apartments", value: "APARTMENTS", icon: "🏢" },
  { label: "Villas", value: "VILLAS", icon: "🏘️" },
  { label: "Individual Houses", value: "INDIVIDUAL_HOUSES", icon: "🏠" },
  { label: "Commercial", value: "COMMERCIAL", icon: "🏬" },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const styles = {
  page: {
    padding: "24px",
    color: "#172554",
    minHeight: "100%",
  },
  heading: {
    fontSize: "28px",
    fontWeight: 800,
    margin: 0,
  },
  subtitle: {
    color: "#64748b",
    marginTop: "7px",
    marginBottom: "24px",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "14px",
    marginBottom: "24px",
  },
  stat: {
    background: "linear-gradient(135deg, #ffffff, #eff6ff)",
    border: "1px solid #dbeafe",
    borderRadius: "16px",
    padding: "18px",
    boxShadow: "0 5px 18px rgba(30,64,175,0.06)",
  },
  filters: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap" as const,
    marginBottom: "22px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "17px",
    overflow: "hidden",
    boxShadow: "0 6px 20px rgba(15,23,42,0.06)",
  },
  image: {
    width: "100%",
    height: "175px",
    objectFit: "cover" as const,
    background: "#e0e7ff",
  },
  cardBody: {
    padding: "17px",
  },
  button: {
    border: 0,
    borderRadius: "10px",
    padding: "10px 15px",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryButton: {
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    padding: "9px 13px",
    background: "#ffffff",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default function Properties() {
  const [projects, setProjects] = useState<RealEstateProject[]>([]);
  const [inventory, setInventory] = useState<PropertyInventory[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyType | "ALL">("ALL");
  const [selectedProject, setSelectedProject] =
    useState<RealEstateProject | null>(null);
  const [loading, setLoading] = useState(true);
  const [inventoryLoading, setInventoryLoading] = useState(false);
  const [error, setError] = useState("");
  const [inventoryError, setInventoryError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      setLoading(true);
      setError("");

      try {
        const response = await propertiesService.getProjects();

        if (active) {
          setProjects(response.projects ?? []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load properties."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "ALL") return projects;

    return projects.filter(
      (project) =>
        project.project_type?.toUpperCase() === selectedCategory
    );
  }, [projects, selectedCategory]);

  async function openInventory(project: RealEstateProject) {
    setSelectedProject(project);
    setInventory([]);
    setInventoryError("");
    setInventoryLoading(true);

    try {
      const response =
        await propertiesService.getProjectInventory(project.id);

      setInventory(response.properties ?? []);
    } catch (err) {
      setInventoryError(
        err instanceof Error
          ? err.message
          : "Unable to load project inventory."
      );
    } finally {
      setInventoryLoading(false);
    }
  }

  function closeInventory() {
    setSelectedProject(null);
    setInventory([]);
    setInventoryError("");
  }

  return (
    <div style={styles.page}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <div>
          <h1 style={styles.heading}>🏡 Properties & Inventory</h1>
          <p style={styles.subtitle}>
            Manage real estate projects and available property inventory.
          </p>
        </div>

        <button
          style={styles.secondaryButton}
          onClick={() => window.location.reload()}
        >
          ↻ Refresh
        </button>
      </div>

      <div style={styles.stats}>
        <div style={styles.stat}>
          <div style={{ fontSize: "13px", color: "#64748b" }}>
            Total Projects
          </div>
          <div style={{ fontSize: "27px", fontWeight: 800, color: "#2563eb" }}>
            {projects.length}
          </div>
        </div>

        <div style={styles.stat}>
          <div style={{ fontSize: "13px", color: "#64748b" }}>
            Categories
          </div>
          <div style={{ fontSize: "27px", fontWeight: 800, color: "#7c3aed" }}>
            5
          </div>
        </div>

        <div style={styles.stat}>
          <div style={{ fontSize: "13px", color: "#64748b" }}>
            Displayed Projects
          </div>
          <div style={{ fontSize: "27px", fontWeight: 800, color: "#059669" }}>
            {filteredProjects.length}
          </div>
        </div>
      </div>

      <div style={styles.filters}>
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setSelectedCategory(category.value)}
            style={{
              ...styles.secondaryButton,
              background:
                selectedCategory === category.value
                  ? "#2563eb"
                  : "#ffffff",
              color:
                selectedCategory === category.value
                  ? "#ffffff"
                  : "#334155",
              borderColor:
                selectedCategory === category.value
                  ? "#2563eb"
                  : "#cbd5e1",
            }}
          >
            {category.icon} {category.label}
          </button>
        ))}
      </div>

      {loading && (
        <p style={{ color: "#2563eb", fontWeight: 600 }}>
          Loading projects from database...
        </p>
      )}

      {error && (
        <div style={{
          padding: "15px",
          borderRadius: "12px",
          background: "#fee2e2",
          color: "#991b1b",
          marginBottom: "20px",
        }}>
          <strong>Unable to load projects:</strong> {error}
        </div>
      )}

      {!loading && !error && filteredProjects.length === 0 && (
        <div style={{
          padding: "35px",
          textAlign: "center",
          background: "#ffffff",
          borderRadius: "16px",
          border: "1px dashed #cbd5e1",
        }}>
          <div style={{ fontSize: "38px" }}>🏘️</div>
          <h3>No projects found</h3>
          <p style={{ color: "#64748b" }}>
            No database projects are available in this category.
          </p>
        </div>
      )}

      <div style={styles.grid}>
        {filteredProjects.map((project) => {
          const photo = project.photo_urls?.[0];

          return (
            <div key={project.id} style={styles.card}>
              {photo ? (
                <img
                  src={photo}
                  alt={project.project_name}
                  style={styles.image}
                />
              ) : (
                <div style={{
                  ...styles.image,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "48px",
                }}>
                  🏡
                </div>
              )}

              <div style={styles.cardBody}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "8px",
                  alignItems: "center",
                }}>
                  <span style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#2563eb",
                    background: "#dbeafe",
                    padding: "5px 8px",
                    borderRadius: "20px",
                  }}>
                    {project.project_type.replaceAll("_", " ")}
                  </span>

                  {project.is_demo && (
                    <span style={{
                      fontSize: "10px",
                      fontWeight: 800,
                      color: "#92400e",
                      background: "#fef3c7",
                      padding: "5px 8px",
                      borderRadius: "20px",
                    }}>
                      DEMO DATA
                    </span>
                  )}
                </div>

                <h3 style={{ margin: "13px 0 7px", fontSize: "18px" }}>
                  {project.project_name}
                </h3>

                <p style={{
                  color: "#64748b",
                  fontSize: "13px",
                  margin: "5px 0",
                }}>
                  📍 {project.area_locality
                    ? `${project.area_locality}, `
                    : ""}
                  {project.location}
                  {project.district ? `, ${project.district}` : ""}
                </p>

                <p style={{
                  color: "#059669",
                  fontSize: "17px",
                  fontWeight: 800,
                  margin: "13px 0",
                }}>
                  Starting from {formatPrice(project.starting_price)}
                </p>

                {project.description && (
                  <p style={{
                    color: "#64748b",
                    fontSize: "13px",
                    lineHeight: 1.5,
                  }}>
                    {project.description}
                  </p>
                )}

                <button
                  style={{ ...styles.button, width: "100%", marginTop: "10px" }}
                  onClick={() => openInventory(project)}
                >
                  View Inventory →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedProject && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          background: "rgba(15,23,42,0.65)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "18px",
        }}>
          <div style={{
            width: "100%",
            maxWidth: "850px",
            maxHeight: "85vh",
            overflowY: "auto",
            background: "#ffffff",
            borderRadius: "18px",
            padding: "24px",
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "12px",
              alignItems: "center",
            }}>
              <div>
                <h2 style={{ margin: 0 }}>
                  {selectedProject.project_name}
                </h2>
                <p style={{ color: "#64748b", marginBottom: "15px" }}>
                  Available inventory from database
                </p>
              </div>

              <button
                style={styles.secondaryButton}
                onClick={closeInventory}
              >
                ✕ Close
              </button>
            </div>

            {inventoryLoading && (
              <p style={{ color: "#2563eb" }}>
                Loading inventory...
              </p>
            )}

            {inventoryError && (
              <p style={{ color: "#dc2626" }}>{inventoryError}</p>
            )}

            {!inventoryLoading &&
              !inventoryError &&
              inventory.length === 0 && (
                <p style={{ color: "#64748b" }}>
                  No available inventory found for this project.
                </p>
              )}

            <div style={styles.grid}>
              {inventory.map((property) => (
                <div key={property.id} style={styles.card}>
                  {property.photo_urls?.[0] ? (
                    <img
                      src={property.photo_urls[0]}
                      alt={property.property_name}
                      style={styles.image}
                    />
                  ) : (
                    <div style={{
                      ...styles.image,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "40px",
                    }}>
                      🏠
                    </div>
                  )}

                  <div style={styles.cardBody}>
                    <h3 style={{ marginTop: 0 }}>
                      {property.property_name}
                    </h3>

                    <p style={{ color: "#64748b", fontSize: "13px" }}>
                      {property.property_type.replaceAll("_", " ")}
                    </p>

                    <p style={{
                      color: "#059669",
                      fontWeight: 800,
                      fontSize: "18px",
                    }}>
                      {formatPrice(property.price)}
                    </p>

                    {property.area_sqft != null && (
                      <p>📐 {property.area_sqft.toLocaleString("en-IN")} sq.ft.</p>
                    )}

                    {property.bhk != null && <p>🛏️ {property.bhk} BHK</p>}

                    <p style={{ fontSize: "13px", color: "#64748b" }}>
                      Status: {property.availability_status}
                    </p>

                    {property.description && (
                      <p style={{ fontSize: "13px", color: "#64748b" }}>
                        {property.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
