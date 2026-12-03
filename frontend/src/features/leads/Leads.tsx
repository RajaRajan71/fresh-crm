
import { useEffect, useMemo, useState } from "react";
import { leadsService } from "../../services/leads.service";
import Loading from "../../components/common/Loading";
import ErrorMessage from "../../components/common/ErrorMessage";
import type { Lead, LeadStatus } from "../../types/lead";

const statuses: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "SITE_VISIT",
  "NEGOTIATION",
  "BOOKED",
  "LOST",
];

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  async function loadLeads() {
    try {
      setLoading(true);
      setError("");

      const response = await leadsService.getAll();
      setLeads(Array.isArray(response.leads) ? response.leads : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load leads"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadLeads();
  }, []);

  async function updateStatus(
    customerId: number,
    status: LeadStatus
  ) {
    try {
      setUpdatingId(customerId);
      setError("");

      await leadsService.updateStatus(customerId, status);
      await loadLeads();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update status"
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredLeads = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return leads.filter((lead) => {
      const customerName = String(lead.customer_name ?? "");
      const contactNumber = String(lead.contact_number ?? "");

      const matchesSearch =
        customerName.toLowerCase().includes(searchText) ||
        contactNumber.toLowerCase().includes(searchText);

      const matchesStatus =
        filter === "ALL" || lead.lead_status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, filter]);

  if (loading) {
    return <Loading message="Loading leads..." />;
  }

  return (
    <section className="leads-page">
      <style>{`
        .leads-page { color: #172554; }
        .leads-page h2 { margin-bottom: 6px; font-size: 26px; }
        .leads-page > p { color: #64748b; }
        .lead-toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin: 22px 0;
        }
        .lead-toolbar input,
        .lead-toolbar select,
        .lead-toolbar button,
        .leads-page tbody select {
          padding: 11px 14px;
          border: 1px solid #dbeafe;
          border-radius: 10px;
          background: white;
          font: inherit;
        }
        .lead-toolbar input { flex: 1; min-width: 220px; }
        .lead-toolbar button {
          border: none;
          color: white;
          background: linear-gradient(135deg,#2563eb,#7c3aed);
          cursor: pointer;
          font-weight: 600;
        }
        .table-wrapper {
          overflow-x: auto;
          background: white;
          border-radius: 14px;
          box-shadow: 0 5px 20px rgba(30,64,175,.08);
        }
        .leads-page table {
          width: 100%;
          border-collapse: collapse;
          min-width: 750px;
        }
        .leads-page th {
          padding: 15px;
          text-align: left;
          color: #1e3a8a;
          background: #eff6ff;
        }
        .leads-page td {
          padding: 14px 15px;
          border-top: 1px solid #eaf0fa;
        }
        .leads-page tbody tr:hover { background: #f8faff; }
      `}</style>

      <h2>Lead Management</h2>
      <p>Manage and track your customer enquiries.</p>

      {error && (
        <ErrorMessage
          message={error}
          onRetry={() => void loadLeads()}
        />
      )}

      <div className="lead-toolbar">
        <input
          type="search"
          placeholder="Search customer or contact..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="ALL">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status.replace("_", " ")}
            </option>
          ))}
        </select>

        <button type="button" onClick={() => void loadLeads()}>
          Refresh
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Service</th>
              <th>Location</th>
              <th>Budget</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.customer_id}>
                <td>{lead.customer_name || "Unknown customer"}</td>
                <td>{lead.contact_number || "—"}</td>
                <td>{lead.interested_service || "—"}</td>
                <td>{lead.preferred_location || "—"}</td>
                <td>{lead.budget || "—"}</td>
                <td>
                  <select
                    value={lead.lead_status || "NEW"}
                    disabled={updatingId === lead.customer_id}
                    onChange={(event) =>
                      void updateStatus(
                        lead.customer_id,
                        event.target.value as LeadStatus
                      )
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}

            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan={6}>No matching leads found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p>Total matching leads: {filteredLeads.length}</p>
    </section>
  );
}
