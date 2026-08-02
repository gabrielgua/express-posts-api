# shared/middlewares/

Cross-cutting express middleware — the concerns that apply to many routes and belong
to no module.

## What goes in here

    error-handler.ts     the last middleware; maps thrown errors to responses
    authenticate.ts      verifies the session/token, attaches the caller to req
    not-found.ts         404 for unmatched routes

## The error handler

There should be exactly one, registered **last** in `src/server.ts`, after all routers:

    app.use(notFound)
    app.use(errorHandler)

It takes four arguments — `(err, req, res, next)` — or express will not recognise it
as an error handler. This is the single most common way this file silently does
nothing.

Express 5 forwards rejected promises from async handlers here automatically, so
controllers need no try/catch. (This was not true in Express 4, which is why most
tutorials wrap everything in `asyncHandler` — you don't need that.)

## Authentication vs authorisation

- **Authentication** belongs here: who is calling? It is identical for every route.
- **Authorisation** does not: may this caller edit _this_ post? That depends on domain
  state and belongs in the use case.

The split keeps middleware free of business rules. This folder answers "who are you",
each use case answers "are you allowed".

## What must NOT go here

- anything module-specific — a middleware that loads a `Post` by id belongs in
  `modules/posts/http/`
- business rules, database queries beyond session lookup
