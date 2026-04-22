import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";

export default function AppDataTable({
  columns,
  rows,
  rowKey,
  loading = false,
  emptyMessage = "No records found.",
  pagination,
}) {
  return (
    <Paper variant="outlined" sx={{ overflow: "hidden", borderColor: "rgba(148,163,184,0.2)" }}>
      <TableContainer sx={{ maxWidth: "100%", overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  align={column.align || "left"}
                  sx={{ whiteSpace: "nowrap", fontWeight: 700 }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <Box sx={{ py: 5, display: "grid", placeItems: "center" }}>
                    <CircularProgress size={28} />
                  </Box>
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <Box sx={{ py: 5, textAlign: "center" }}>
                    <Typography color="text.secondary">{emptyMessage}</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={rowKey(row)} hover>
                  {columns.map((column) => (
                    <TableCell key={column.key} align={column.align || "left"}>
                      {column.render ? column.render(row) : row[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination && (
        <TablePagination
          component="div"
          count={pagination.total}
          page={Math.max(0, pagination.page - 1)}
          onPageChange={(_, nextPage) => pagination.onPageChange(nextPage + 1)}
          rowsPerPage={pagination.pageSize}
          onRowsPerPageChange={(event) =>
            pagination.onPageSizeChange(Number(event.target.value))
          }
          rowsPerPageOptions={[5, 10, 20, 50]}
        />
      )}
    </Paper>
  );
}
