import { useCallback, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import LockPersonRoundedIcon from "@mui/icons-material/LockPersonRounded";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";

import api from "../api";
import AppDataTable from "../components/AppDataTable";
import PageSection from "../components/PageSection";
import StatCard from "../components/StatCard";
import TableFilters from "../components/TableFilters";
import { useConfirmDialog } from "../context/ConfirmDialogContext";
import usePaginatedTable from "../hooks/usePaginatedTable";

export default function AdminPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { confirm } = useConfirmDialog();

  const fetchUsers = useCallback(async (params) => {
    const normalizedParams = {
      ...params,
      search: params.search || undefined,
      role: params.role === "all" ? undefined : params.role,
      is_active:
        params.is_active === "all"
          ? undefined
          : params.is_active === "true"
            ? true
            : params.is_active === "false"
              ? false
              : undefined,
      mfa_enabled:
        params.mfa_enabled === "all"
          ? undefined
          : params.mfa_enabled === "true"
            ? true
            : params.mfa_enabled === "false"
              ? false
              : undefined,
    };
    const res = await api.get("/admin/users", { params: normalizedParams });
    return res.data;
  }, []);

  const {
    rows: users,
    meta,
    search,
    filters,
    loading,
    updateFilter,
    updateSearch,
    setPage,
    setPageSize,
    refresh,
  } = usePaginatedTable(fetchUsers, {
    role: "all",
    is_active: "all",
    mfa_enabled: "all",
  });

  const updateRole = async (userId, role) => {
    setError("");
    setMessage("");
    const targetUser = users.find((user) => user.id === userId);
    const accepted = await confirm({
      title: "Confirm role change",
      description: `Apply the role "${role}" to ${targetUser?.email}?`,
      confirmLabel: "Update role",
    });
    if (!accepted) {
      return;
    }

    try {
      await api.patch(`/admin/users/${userId}/role`, { role });
      setMessage("Role updated successfully");
      refresh();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to update role");
    }
  };

  const updateStatus = async (userId, isActive) => {
    setError("");
    setMessage("");
    const targetUser = users.find((user) => user.id === userId);
    const accepted = await confirm({
      title: isActive ? "Activate account" : "Deactivate account",
      description: `${isActive ? "Restore" : "Restrict"} access for ${targetUser?.email}?`,
      confirmLabel: isActive ? "Activate" : "Deactivate",
      confirmColor: isActive ? "primary" : "warning",
    });
    if (!accepted) {
      return;
    }

    try {
      await api.patch(`/admin/users/${userId}/status`, { is_active: isActive });
      setMessage("User status updated successfully");
      refresh();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to update user status");
    }
  };

  const filterOptions = useMemo(
    () => [
      {
        key: "role",
        label: "Role",
        value: filters.role,
        onChange: (value) => updateFilter("role", value),
        options: [
          { label: "All roles", value: "all" },
          { label: "Admin", value: "admin" },
          { label: "User", value: "user" },
        ],
      },
      {
        key: "is_active",
        label: "Status",
        value: filters.is_active,
        onChange: (value) => updateFilter("is_active", value),
        options: [
          { label: "All statuses", value: "all" },
          { label: "Active", value: "true" },
          { label: "Inactive", value: "false" },
        ],
      },
      {
        key: "mfa_enabled",
        label: "MFA",
        value: filters.mfa_enabled,
        onChange: (value) => updateFilter("mfa_enabled", value),
        options: [
          { label: "All MFA states", value: "all" },
          { label: "Enabled", value: "true" },
          { label: "Disabled", value: "false" },
        ],
      },
    ],
    [filters, updateFilter]
  );

  const columns = useMemo(
    () => [
      { key: "id", label: "ID" },
      { key: "full_name", label: "Name" },
      { key: "email", label: "Email" },
      {
        key: "role",
        label: "Role",
        render: (user) => (
          <Chip
            label={user.role}
            color={user.role === "admin" ? "primary" : "default"}
            variant={user.role === "admin" ? "filled" : "outlined"}
          />
        ),
      },
      {
        key: "is_active",
        label: "Status",
        render: (user) => (
          <Chip
            label={user.is_active ? "Active" : "Inactive"}
            color={user.is_active ? "success" : "warning"}
          />
        ),
      },
      {
        key: "mfa_enabled",
        label: "MFA",
        render: (user) => (
          <Chip
            label={user.mfa_enabled ? "Enabled" : "Not enabled"}
            color={user.mfa_enabled ? "success" : "default"}
            variant={user.mfa_enabled ? "filled" : "outlined"}
          />
        ),
      },
      {
        key: "role_action",
        label: "Role Action",
        render: (user) => (
          <TableFiltersRoleButton user={user} onUpdateRole={updateRole} />
        ),
      },
      {
        key: "status_action",
        label: "Status Action",
        render: (user) => (
          <Button
            size="small"
            variant={user.is_active ? "outlined" : "contained"}
            color={user.is_active ? "warning" : "primary"}
            onClick={() => updateStatus(user.id, !user.is_active)}
          >
            {user.is_active ? "Deactivate" : "Activate"}
          </Button>
        ),
      },
    ],
    [updateRole, updateStatus]
  );

  return (
    <PageSection
      eyebrow="Administration"
      title="User governance console"
      subtitle="Manage role assignments, enforce active status, and maintain least-privilege access from a single view."
    >
      <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
        <StatCard
          label="Total Users"
          value={meta.total}
          helper="All identities currently stored in the platform."
          icon={<ManageAccountsRoundedIcon color="primary" />}
        />
        <StatCard
          label="Admins"
          value={users.filter((user) => user.role === "admin").length}
          helper="Accounts with elevated governance privileges."
          icon={<AdminPanelSettingsRoundedIcon color="primary" />}
        />
        <StatCard
          label="Inactive"
          value={users.filter((user) => !user.is_active).length}
          helper="Accounts currently blocked from login and protected APIs."
          icon={<LockPersonRoundedIcon color="primary" />}
          accent="warning.main"
        />
      </Stack>

        <Card>
        <CardContent sx={{ p: 3.5 }}>
          <Stack spacing={2.5}>
            <Typography variant="h5">Identity administration</Typography>
            {message && <Alert severity="success">{message}</Alert>}
            {error && <Alert severity="error">{error}</Alert>}
            <TableFilters
              searchValue={search}
              onSearchChange={updateSearch}
              searchPlaceholder="Search by ID, name, or email"
              filters={filterOptions}
            />
            <AppDataTable
              columns={columns}
              rows={users}
              rowKey={(user) => user.id}
              loading={loading}
              emptyMessage="No users matched the current search and filters."
              pagination={{
                page: meta.page,
                pageSize: meta.page_size,
                total: meta.total,
                onPageChange: setPage,
                onPageSizeChange: setPageSize,
              }}
            />
          </Stack>
        </CardContent>
      </Card>
    </PageSection>
  );
}

function TableFiltersRoleButton({ user, onUpdateRole }) {
  return (
    <Button
      size="small"
      variant="text"
      onClick={() => onUpdateRole(user.id, user.role === "admin" ? "user" : "admin")}
    >
      Make {user.role === "admin" ? "User" : "Admin"}
    </Button>
  );
}
