import { expect, test } from '../../src/fixtures/api.fixture.ts';
import { postSchema, type NewPost } from '../../src/api/schemas/post.schema.ts';

const newPost: NewPost = {
  userId: 1,
  title: 'Checkout flow notes',
  body: 'Item total, tax and total are verified in integer cents.',
};

test('POST /posts returns 201 with the echoed post, but the service does not persist the post', async ({
  postsClient,
}) => {
  const created = await postsClient.createPost(newPost);

  expect(created.status, 'POST /posts should respond with 201 Created').toBe(201);
  expect(created.body).toMatchSchema(postSchema);
  const { id, ...echoedPost } = postSchema.parse(created.body);
  expect(echoedPost, 'Created post should echo the sent payload').toEqual(newPost);

  const readBack = await postsClient.getPost(id);

  expect(
    readBack.status,
    `GET /posts/${id} should respond with 404 because nothing is stored`,
  ).toBe(404);
});
