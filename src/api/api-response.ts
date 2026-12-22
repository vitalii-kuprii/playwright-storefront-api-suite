import type { APIResponse } from '@playwright/test';

export type ApiResponse = { status: number; body: unknown };

export async function toApiResponse(response: APIResponse): Promise<ApiResponse> {
  const contentType = response.headers()['content-type'] ?? '';
  const body: unknown = contentType.includes('application/json')
    ? await response.json()
    : await response.text();
  return { status: response.status(), body };
}
