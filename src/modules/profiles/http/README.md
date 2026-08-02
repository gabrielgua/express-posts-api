# profiles/http/

Router, controllers and request validation for profile endpoints. Thin — parse, call
a use case, choose a status code.

Expected files:

    profiles.routes.ts
    profiles.controller.ts
    profiles.schema.ts

Mounted in `src/server.ts`:

    app.use('/profiles', profilesRouter)

## Notes for this module

- Profiles are looked up by `username`, not `id`, in public routes:
  `GET /profiles/:username`. Keep the internal UUID out of URLs people share.
- The "only the owner may edit" rule is enforced in the use case. This layer's job is
  to read the authenticated user off the request and pass it down as a plain value —
  not to compare ids itself.
- `avatar_url` is nullable. Serialise it as `null`, not as an omitted key, so clients
  get a stable response shape.

See `modules/users/http/README.md` for the full layer contract.
