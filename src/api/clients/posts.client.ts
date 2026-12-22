import type { APIRequestContext } from '@playwright/test';
import { toApiResponse, type ApiResponse } from '../api-response.ts';
import type { NewPost } from '../schemas/post.schema.ts';

export class PostsClient {
  constructor(private readonly request: APIRequestContext) {}

  async createPost(post: NewPost): Promise<ApiResponse> {
    return toApiResponse(await this.request.post('/posts', { data: post }));
  }

  async getPost(id: number): Promise<ApiResponse> {
    return toApiResponse(await this.request.get(`/posts/${id}`));
  }
}
