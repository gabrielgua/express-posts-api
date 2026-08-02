# shared/errors/

The error vocabulary the whole app throws, and the single place that decides which
HTTP status each one becomes.

## What goes in here

    app-error.ts        the base class
    http-errors.ts      NotFoundError, ConflictError, UnauthorizedError, ...

    export class AppError extends Error {
      constructor(
        message: string,
        readonly status: number,
        readonly code: string
      ) {
        super(message)
        this.name = new.target.name
      }
    }

    export class NotFoundError extends AppError {
      constructor(what: string) {
        super(`${what} not found`, 404, 'NOT_FOUND')
      }
    }

## How this is meant to be used

Use cases throw these. Controllers do not catch them. The error middleware in
`shared/middlewares/` catches everything, and:

- an `AppError` becomes its own `status` and `code`
- anything else becomes a 500 with a generic message, logged in full server-side

That last part matters: it is what stops a stray `SequelizeUniqueConstraintError` or a
stack trace from reaching a client.

## Why the status code lives on the error

The alternative is every controller translating domain failures into status codes, and
the translation drifting between routes — the same "already exists" answering 409 in
one place and 400 in another. Deciding once, at the point the error is defined, keeps
the API consistent for free.

Keep this layer free of `req`/`res`: an error must be throwable from a queue worker or
a CLI script, where there is no response to write to.
