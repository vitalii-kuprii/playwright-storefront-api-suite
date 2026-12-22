import type { APIRequestContext } from '@playwright/test';
import { toApiResponse, type ApiResponse } from '../api-response.ts';

export class UsersClient {
  constructor(private readonly request: APIRequestContext) {}

  async getUser(id: number): Promise<ApiResponse> {
    return toApiResponse(await this.request.get(`/users/${id}`));
  }
}
