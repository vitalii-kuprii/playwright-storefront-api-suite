# playwright-storefront-api-suite

Playwright + TypeScript UI and API test suite with pinned known defects, plus a Postman collection and two SQL queries.

- UI: checkout on [saucedemo.com](https://www.saucedemo.com/) for the standard and problem demo users.
- API: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) users and posts.

## Install and run

Requires Node.js 22 or newer.

```bash
npm ci
npx playwright install chromium
cp .env.example .env
```

`.env.example` holds the public saucedemo demo credentials, so copying it is enough.

| Command                                                       | What it does                                                   |
| ------------------------------------------------------------- | -------------------------------------------------------------- |
| `npm test`                                                    | Full suite: setup, UI and API projects                         |
| `npm run test:ui`                                             | UI project (runs the login setup first)                        |
| `npm run test:api`                                            | API project only, no browser and no login                      |
| `npx playwright test tests/api/users.spec.ts`                 | A single spec file                                             |
| `npx playwright test -g "problem user"`                       | Tests whose title matches                                      |
| `npm run report`                                              | Opens the HTML report from the last run (`playwright-report/`) |
| `npm run lint` / `npm run typecheck` / `npm run format:check` | Static checks                                                  |

The `problem user` checkout is reported as an **expected failure** for known bug `SD-1`. Its row shows the bug id and title as an annotation, and the run still counts as passed. If the defect disappears or fails differently, the test turns red.

## Postman collection

- Collection: `postman/collection.json` (Collection v2.1). Environment: `postman/environment.json`, which holds only `baseUrl`.
- Run it with Newman: `npm run postman`. You can also import both files into Postman and use Collection Runner.
- Requests: list users, list posts of the first user, get a missing post (expects 404). Each request declares only `expectedStatus` and `schemaName`. The status and JSON schema checks live in the collection-level scripts. The collection pre-request script clears those values, so a request that forgets to declare them fails.

## SQL queries

`sql/queries.sql` contains two queries for the W3Schools sample database ([SQL Try-It editor](https://www.w3schools.com/sql/trysql.asp?filename=trysql_select_all)). Paste a query into the editor and run it.

1. Customers with orders shipped by United Package: number of distinct orders and their total value (45 rows).
2. Customers who have orders but none shipped by United Package (29 rows).

## Design decisions

- **Layers:** page objects and API clients hold every locator and URL. Each page declares its locators once as readonly fields in the constructor, and every method reuses them. Fixtures inject them, and specs read as scenarios built only from domain actions and `expect...` checks. ESLint forbids raw locators and the raw `request` fixture in `tests/`.
- **Login:** a `setup` project logs in once per user and saves a separate storage state. UI tests start logged in. The `api` project has its own baseURL and no browser, login or setup dependency, so it runs alone in seconds.
- **Known bugs:** one checkout scenario runs for both users. The problem user only declares `knownBug: 'SD-1'`. The typed `step` fixture marks the test as an expected failure only when the pinned step fails with the registered symptom. Any other failure, a different error, a bug that no longer reproduces, or a bug marked `fixed` that still fails all turn the test red. In a real project the status would come from the linked Jira ticket, not from a file in the repo.
- **Money:** prices are read from the inventory page, and expected totals are calculated in integer cents with a named `TAX_RATE`, so float rounding cannot cause false results.
- **Test data:** each test builds its own customer with faker and picks two random products from those every user can add (`src/test-data/checkout.data.ts`), so no test depends on fixed values or on another test. The failure message names the generated values, which is enough to reproduce a failure.
- **API contracts:** clients return `{ status, body: unknown }` and parse JSON only for JSON responses. Tests assert the status first, then a strict zod schema through a custom `toMatchSchema` matcher. JSONPlaceholder fakes writes, so the POST test asserts 201 and the echoed payload, then asserts that reading the post back returns 404.
- **Timeouts:** an explicit `actionTimeout` (10 s) and expect timeout (5 s) sit below the 30 s test timeout, so a broken step fails as a readable action or assertion error instead of a test timeout. There are no fixed waits; every check is a web-first assertion.
- **Skipped on purpose:** CI pipeline, extra login and negative tests, tags and a full test-data factory beyond the checkout customer and products. The scope is one checkout scenario and two endpoints, and each of these would add structure without adding coverage here.
- **At 500 tests and five engineers:** tags and sharded CI with a blob-report merge; known bugs synced from the issue tracker; a shared data factory with seeded runs and API-based state setup instead of UI clicks; component-level page fragments; code owners and lint rules as the shared contract.

## Assumptions

- The tax rate is 8%, as shown on the checkout overview (for example, $129.94 gives $10.40 tax). Tax is rounded half-up to the cent.
- The credentials are the public saucedemo demo values. They live only in `.env.example` and `.env`, never in code.
- The problem user can add only some products to the cart. Each run picks two of the products both users can add (Sauce Labs Backpack, Bike Light, Onesie), so the scenario reaches the real defect. The cart and the overview list items in the order they were added.
- Live check: typing into Last Name changes First Name, and Last Name stays empty. The test fails at that step, in the customer form check, before Continue shows "Last Name is required".
- In Postman, the posts request uses the id of the first user returned by `/users`, not a hard-coded id. The missing post id is 99999.
- JSONPlaceholder: `POST /posts` returns 201 with id 101, and `GET /posts/101` and `GET /posts/99999` return 404.
- The SQL dialect is the one the W3Schools editor runs. The queries use only portable constructs (`JOIN`, `EXISTS`, `COUNT(DISTINCT)`, `ROUND`) and were also checked in SQLite on a small hand-made data set.
