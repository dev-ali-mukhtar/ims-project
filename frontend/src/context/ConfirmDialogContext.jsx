import { createContext, useCallback, useContext, useMemo, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

const ConfirmDialogContext = createContext(null);

export function ConfirmDialogProvider({ children }) {
  const [dialogState, setDialogState] = useState({
    open: false,
    title: "",
    description: "",
    confirmLabel: "Confirm",
    confirmColor: "primary",
    resolve: null,
  });

  const confirm = useCallback((options) => {
    return new Promise((resolve) => {
      setDialogState({
        open: true,
        title: options.title,
        description: options.description,
        confirmLabel: options.confirmLabel || "Confirm",
        confirmColor: options.confirmColor || "primary",
        resolve,
      });
    });
  }, []);

  const closeDialog = useCallback(
    (confirmed) => {
      dialogState.resolve?.(confirmed);
      setDialogState((current) => ({ ...current, open: false, resolve: null }));
    },
    [dialogState]
  );

  const value = useMemo(() => ({ confirm }), [confirm]);

  return (
    <ConfirmDialogContext.Provider value={value}>
      {children}
      <Dialog
        open={dialogState.open}
        onClose={() => closeDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>{dialogState.title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{dialogState.description}</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => closeDialog(false)} variant="text">
            Cancel
          </Button>
          <Button
            onClick={() => closeDialog(true)}
            variant="contained"
            color={dialogState.confirmColor}
          >
            {dialogState.confirmLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </ConfirmDialogContext.Provider>
  );
}

export function useConfirmDialog() {
  const value = useContext(ConfirmDialogContext);

  if (!value) {
    throw new Error("useConfirmDialog must be used within ConfirmDialogProvider");
  }

  return value;
}
