export class HttpError extends Error {
  constructor(public readonly status: number, public readonly url: string) {
    super(`La solicitud a ${url} falló con estado ${status}.`);
  }
}

export async function fetchJson<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  if (!response.ok) throw new HttpError(response.status, input);
  return response.json() as Promise<T>;
}
