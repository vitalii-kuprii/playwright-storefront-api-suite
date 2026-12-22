import { expect as baseExpect, test as base } from '@playwright/test';
import { z } from 'zod';
import { PostsClient } from '../api/clients/posts.client.ts';
import { UsersClient } from '../api/clients/users.client.ts';

type ApiFixtures = {
  usersClient: UsersClient;
  postsClient: PostsClient;
};

export const test = base.extend<ApiFixtures>({
  usersClient: async ({ request }, use) => use(new UsersClient(request)),
  postsClient: async ({ request }, use) => use(new PostsClient(request)),
});

export const expect = baseExpect.extend({
  toMatchSchema(received: unknown, schema: z.ZodType) {
    const result = schema.safeParse(received);
    if (result.success) {
      return {
        pass: true,
        name: 'toMatchSchema',
        message: () => 'Expected value not to match the schema, but it did',
      };
    }
    return {
      pass: false,
      name: 'toMatchSchema',
      message: () => `Value does not match the schema:\n${z.prettifyError(result.error)}`,
    };
  },
});
