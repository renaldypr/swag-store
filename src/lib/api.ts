import "server-only";

import type { ApiError, ApiSuccess } from "./types";

const BASE_URL =
  process.env.API_BASE_URL ?? "https://vercel-swag-store-api.vercel.app/api";

export class ApiRequestError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<{ body: ApiSuccess<T>; headers: Headers }> {
  const headers = new Headers(init.headers);
  headers.set(
    "x-vercel-protection-bypass",
    process.env.VERCEL_PROTECTION_BYPASS ?? "",
  );
  if (init.body) headers.set("Content-Type", "application/json");

  const res = await fetch(`${BASE_URL}${path}`, { ...init, headers });
  const json = (await res.json().catch(() => null)) as
    | ApiSuccess<T>
    | ApiError
    | null;

  if (!res.ok || !json || !json.success) {
    const error = json && !json.success ? json.error : undefined;
    throw new ApiRequestError(
      res.status,
      error?.code ?? "UNKNOWN",
      error?.message ?? `Request to ${path} failed with ${res.status}`,
    );
  }

  return { body: json, headers: res.headers };
}
