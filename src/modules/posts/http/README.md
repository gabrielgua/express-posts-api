# posts/http/

Router, controllers and request validation for post endpoints.

Expected files:

    posts.routes.ts
    posts.controller.ts
    posts.schema.ts

Mounted in `src/server.ts`:

    app.use('/posts', postsRouter)

## Notes for this module

- Pagination parameters (`?page`, `?limit`) are parsed and bounded **here** — coerce
  to numbers, clamp `limit` to a sane maximum, then hand clean values to the use case.
  An unbounded `limit` straight from the query string is a denial-of-service waiting
  to happen.
- `POST /posts` returns 201 with the created post; `PATCH` returns 200;
  `DELETE` returns 204 with no body.
- The author is taken from the authenticated session, never from the request body.
  Accepting `profile_id` from the client lets anyone post as anyone.

See `modules/users/http/README.md` for the full layer contract.
