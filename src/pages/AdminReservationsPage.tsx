import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Tables, listTableApi } from "../api/table.api";
import { type Order, listOrderAdminApi, createOrderApi, updateOrderApi, deleteOrderApi } from "../api/order.api";

export default function AdminVehiculosPage() {
  const [items, setItems] = useState<Order[]>([]);
  const [mesas, setMesas] = useState<Tables[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [mesa, setMesa] = useState<number>(0);
  const [itemSummary, setItemSummary] = useState("");
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("pendiente");

  const load = async () => {
    try {
      setError("");
      const data = await listOrderAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar vehículos. ¿Login? ¿Token admin?");
    }
  };

  const loadMarcas = async () => {
    try {
      const data = await listTableApi();
      setMesas(data.results); // DRF paginado
      if (!mesa && data.results.length > 0) setMesa(data.results[0].id);
    } catch {
      // si falla, no bloquea la pantalla
    }
  };

  useEffect(() => { load(); loadMarcas(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!mesa) return setError("Seleccione una mesa");
      if (!itemSummary.trim() || !status.trim()) return setError("Modelo y placa son requeridos");

      const payload = {
        table_id: Number(mesa),
        item_summary: itemSummary.trim(),
        total: Number(total),
        status: status.trim(),
      };

      if (editId) await updateOrderApi(editId, payload);
      else await createOrderApi(payload as any);

      setEditId(null);
      setItemSummary("");
      setStatus("");
      await load();
    } catch {
      setError("No se pudo guardar vehículo. ¿Token admin?");
    }
  };

  const startEdit = (v: Order) => {
    setEditId(v.id);
    setMesa(v.table_id);
    setItemSummary(v.item_summary);
    setTotal(v.total);
    setStatus(v.status);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteOrderApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar vehículo. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Vehículos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <FormControl sx={{ width: 260 }}>
              <InputLabel id="marca-label">Mesa</InputLabel>
              <Select
                labelId="marca-label"
                label="Mesa"
                value={mesa}
                onChange={(e) => setMesa(Number(e.target.value))}
              >
                {mesas.map((m) => (
                  <MenuItem key={m.id} value={m.id}>
                    {m.name} (#{m.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="Descripcion" value={itemSummary} onChange={(e) => setItemSummary(e.target.value)} fullWidth />
            <TextField label="Precio" type="number" value={total} onChange={(e) => setTotal(Number(e.target.value))} sx={{ width: 160 }} />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Select label="Estado" value={status} onChange={(e) => setStatus(e.target.value)} sx={{ width: 220 }} >
              <MenuItem key="pendiente" value= "pendiente" >Pendiente</MenuItem>
              <MenuItem key="en progreso" value= "en progreso" >En progreso</MenuItem>
              <MenuItem key="servido" value= "servido" >Servido</MenuItem>
              <MenuItem key="pagado" value= "pagado" >Pagado</MenuItem>
              </Select>

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setItemSummary(""); setTotal(0); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadMarcas(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Mesa</TableCell>
              <TableCell>Descripcion</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.tableid_nombre ?? v.table_id}</TableCell>
                <TableCell>{v.item_summary}</TableCell>
                <TableCell>{v.total}</TableCell>
                <TableCell>{v.status}</TableCell>
     
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}