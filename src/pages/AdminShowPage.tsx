import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Tables, listTableApi, createTableApi, updateTableApi, deleteTableApi } from "../api/table.api";
import { N } from "ethers";
import { Pause } from "@mui/icons-material";

export default function AdminMarcasPage() {
  const [items, setItems] = useState<Tables[]>([]);
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("")
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listTableApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar marcas. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
        setError("");
        if (!name.trim()) return setError("Nombre requerido");
        if (!capacity.trim()) return setError("Modelo y placa son requeridos");

        const payload = {
            name: name.trim(), // Keep it as a string, remove Number()
            capacity: Number(capacity),
        }

        if (editId) await updateTableApi(editId, payload);
        else await createTableApi(payload as any);
        // ... rest of the function
    } catch {
        setError("No se pudo guardar marca. ¿Token admin?");
    }
};


  const startEdit = (m: Tables) => {
    setEditId(m.id);
    setName(m.name);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteTableApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar marca. ¿Vehículos asociados? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Marcas (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="Nombre marca" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
          <TextField label="Capacidad" type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} fullWidth />

          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          <Button variant="outlined" onClick={() => { setName(""); setEditId(null); setCapacity("")}}>Limpiar</Button>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Capacidad</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((m) => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.name}</TableCell>
                <TableCell>{m.capacity}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(m)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(m.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}