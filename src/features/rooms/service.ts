import "server-only";
import { serverEnv } from "@/lib/env";
import { fetchJson } from "@/lib/http";
import { roomInputSchema, roomSchema, type Room, type RoomInput } from "./schemas";

function roomsUrl(path = ""): string {
  if (!serverEnv.API_URL) throw new Error("API_URL no está configurada.");
  return `${serverEnv.API_URL}/rooms${path}`;
}

export async function getRooms(): Promise<Room[]> {
  const data = await fetchJson<unknown>(roomsUrl(), { next: { revalidate: 60 } });
  return roomSchema.array().parse(data);
}

export async function getRoom(id: number): Promise<Room> {
  const data = await fetchJson<unknown>(roomsUrl(`/${id}`), { next: { revalidate: 60 } });
  return roomSchema.parse(data);
}

export async function createRoom(input: RoomInput): Promise<Room> {
  const data = await fetchJson<unknown>(roomsUrl(), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(roomInputSchema.parse(input)) });
  return roomSchema.parse(data);
}

export async function updateRoom(id: number, input: RoomInput): Promise<Room> {
  const data = await fetchJson<unknown>(roomsUrl(`/${id}`), { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(roomInputSchema.parse(input)) });
  return roomSchema.parse(data);
}

export async function deleteRoom(id: number): Promise<void> {
  await fetchJson<unknown>(roomsUrl(`/${id}`), { method: "DELETE" });
}
