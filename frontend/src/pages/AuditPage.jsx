import { useCallback, useMemo } from "react";
import {
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

import api from "../api";
import AppDataTable from "../components/AppDataTable";
import PageSection from "../components/PageSection";
import TableFilters from "../components/TableFilters";
import usePaginatedTable from "../hooks/usePaginatedTable";

function actionColor(action) {
  if (action.includes("MFA")) return "secondary";
  if (action.includes("STATUS")) return "warning";
  if (action.includes("ROLE")) return "primary";
  if (action.includes("LOGIN")) return "success";
  return "default";
}

export default function AuditPage() {
  const fetchLogs = useCallback(async (params) => {
    const normalizedParams = {
      ...params,
      search: params.search || undefined,
      action: params.action === "all" ? undefined : params.action,
    };
    const res = await api.get("/audit/logs", { params: normalizedParams });
    return res.data;
  }, []);

  const { rows, meta, search, filters, loading, updateFilter, updateSearch, setPage, setPageSize } =
    usePaginatedTable(fetchLogs, {
      action: "all",
    });

  const filterOptions = useMemo(
    () => [
      {
        key: "action",
        label: "Action",
        value: filters.action,
        onChange: (value) => updateFilter("action", value),
        options: [
          { label: "All actions", value: "all" },
          { label: "Register", value: "REGISTER" },
          { label: "Login", value: "LOGIN" },
          { label: "MFA Setup", value: "MFA_SETUP_INITIATED" },
          { label: "MFA Enabled", value: "MFA_ENABLED" },
          { label: "Role Updated", value: "ROLE_UPDATED" },
          { label: "Status Updated", value: "USER_STATUS_UPDATED" },
        ],
      },
    ],
    [filters.action, updateFilter]
  );

  const columns = useMemo(
    () => [
      { key: "id", label: "ID" },
      {
        key: "user",
        label: "User",
        render: (log) => log.user_email || `User #${log.user_id ?? "System"}`,
      },
      {
        key: "action",
        label: "Action",
        render: (log) => (
          <Chip label={log.action} color={actionColor(log.action)} variant="outlined" />
        ),
      },
      {
        key: "details",
        label: "Details",
        render: (log) => log.details || "No details",
      },
      {
        key: "ip_address",
        label: "IP",
        render: (log) => log.ip_address || "N/A",
      },
      {
        key: "timestamp",
        label: "Time",
        render: (log) => new Date(log.timestamp).toLocaleString(),
      },
    ],
    []
  );

  return (
    <PageSection
      eyebrow="Audit"
      title="Security event timeline"
      subtitle="Review authentication, MFA, and administrative changes in chronological order."
    >
      <Card>
        <CardContent sx={{ p: 3.5 }}>
          <Typography variant="h5" sx={{ mb: 2.5 }}>
            Audit log stream
          </Typography>
          <TableFilters
            searchValue={search}
            onSearchChange={updateSearch}
            searchPlaceholder="Search by action, details, IP, or user email"
            filters={filterOptions}
          />
          <AppDataTable
            columns={columns}
            rows={rows}
            rowKey={(log) => log.id}
            loading={loading}
            emptyMessage="No audit logs matched the current search and filters."
            pagination={{
              page: meta.page,
              pageSize: meta.page_size,
              total: meta.total,
              onPageChange: setPage,
              onPageSizeChange: setPageSize,
            }}
          />
        </CardContent>
      </Card>
    </PageSection>
  );
}
