# users/http/

**The delivery layer.** Translates HTTP into a use-case call and the result back into
a response. Deliberately boring and thin.

## What goes in here

    users.routes.ts       the express Router for this module
    users.controller.ts   one handler per route
    users.schema.ts       request body/query validation

A controller should read like four lines: pull input off the request, call the use
case, pick a status code, send the DTO.

    export const register = async (req: Request, res: Response): Promise<void> => {
      const user = await registerUser(req.body)
      res.status(201).json(user)
    }

The router is mounted once in `src/server.ts`:

    app.use('/users', usersRouter)

## This layer owns

- URL shape, HTTP verbs, route parameters
- validating and coercing untrusted input **before** it reaches a use case
- choosing status codes (201 vs 200, 204 on delete)
- reading auth context off the request and passing it down as a plain value

## This layer must NOT contain

- business rules or conditionals about domain state
- database access of any kind
- try/catch that turns errors into responses — throw and let the central error
  middleware in `shared/middlewares/` map it, so every route answers identically

## Validation belongs here, not in the use case

The use case trusts its input DTO. This folder is what makes that trust safe: it is
the boundary where `unknown` JSON from the network becomes a typed DTO. Express 5
forwards async rejections to the error handler automatically, so validation failures
can simply throw.
