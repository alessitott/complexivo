import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Tables = {
     id: number;
     name: string,
     capacity: number,
     is_available: boolean,
    };

export async function listTableApi() {
  const { data } = await http.get<Paginated<Tables>>("/api/mesas/");
  return data; // { count, next, previous, results }
}

export async function createTableApi( payload: Omit<Tables, "id">) {
  const { data } = await http.post<Tables>("/api/mesas/", payload);
  return data;
}

export async function updateTableApi(id: number, payload: Partial<Tables>) {
    const { data } = await http.post<Tables>(`/api/ordenes/${id}/`, payload);
    return data;
  }
export async function deleteTableApi(id: number) {
  await http.delete(`/api/mesas/${id}/`);
}