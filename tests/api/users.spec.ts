import { expect, test } from '../../src/fixtures/api.fixture.ts';
import { userSchema } from '../../src/api/schemas/user.schema.ts';

const userId = 1;

test(`GET /users/${userId} returns the requested user matching the user schema`, async ({
  usersClient,
}) => {
  const response = await usersClient.getUser(userId);

  expect(response.status, `GET /users/${userId} should respond with 200`).toBe(200);
  expect(response.body).toMatchSchema(userSchema);
  expect(userSchema.parse(response.body).id, 'Returned user id should match the requested id').toBe(
    userId,
  );
});
