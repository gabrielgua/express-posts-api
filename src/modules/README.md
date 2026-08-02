# modules/

Each subfolder is a **vertical slice** of the product — one business area, owning its
own HTTP layer, use cases, persistence access and contracts. You should be able to
understand (or delete) a feature by opening a single folder.

This is the opposite of grouping by technical type (`controllers/`, `services/`,
`repositories/` at the top level). Those layers still exist, but _inside_ each module.

## Anatomy of a module

    modules/<name>/
      http/           HTTP delivery — routers, controllers, request validation
      use-cases/      business operations, one per file. The heart of the module.
      repositories/   the only code allowed to touch Sequelize models
      dtos/           plain input/output types passed between the layers above

## How a request flows

    HTTP request
      -> http/         parse + validate, no business rules
      -> use-cases/    decide what happens, enforce rules, orchestrate
      -> repositories/ read/write the database
      -> back out as a DTO, serialised to JSON by the controller

## The one rule that keeps this honest

Dependencies point **inward and downward only**:

- `http/` may import `use-cases/` and `dtos/`
- `use-cases/` may import `repositories/` and `dtos/`
- `repositories/` may import `../../models` and `dtos/`
- **nothing** imports `http/` except the router registration in `src/server.ts`

Concretely, that means a use case never sees `req`/`res`, and never imports a
Sequelize model. If you find yourself wanting to, the logic is in the wrong layer.

## Cross-module access

A module never reaches into another module's `repositories/` or `models`. If `posts`
needs profile data, it calls a _use case_ exported by `profiles`. Anything genuinely
shared lives in `src/shared/`.

## Adding a module

Copy the four folders above, then mount its router in `src/server.ts`:

    app.use('/posts', postsRouter)

## Where the existing code fits

`src/models/`, `src/database/` and `src/config/` stay where they are — they are
infrastructure shared by every module, not part of any one slice.
