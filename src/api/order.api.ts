import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Order = {
  id: number;
  table_id: number;
  tableid_nombre?: string;
  item_summary: string;
  total: number;
  status: string;
  created_at?: string;
};


export async function listOrderAdminApi() {
  const { data } = await http.get<Paginated<Order>>("/api/ordenes/");
  return data;
}

export async function createOrderApi(payload: Omit<Order, "id">) {
  const { data } = await http.post<Order>("/api/ordenes/", payload);
  return data;
}

export async function updateOrderApi(id: number, payload: Partial<Order>) {
  const { data } = await http.put<Order>(`/api/ordenes/${id}/`, payload);
  return data;
}

export async function deleteOrderApi(id: number) {
  await http.delete(`/api/ordenes/${id}/`);
}