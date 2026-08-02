# users/dtos/

**The contracts.** Plain TypeScript types describing what goes into and comes out of a
use case. No behaviour, no decorators, no imports from `sequelize`.

## What goes in here

    user.dto.ts

    export interface RegisterUserInput {
      email: string
      password: string
    }

    export interface UserOutput {
      id: string
      email: string
      is_active: boolean
      created_at: Date
    }

## Why these exist separately from the model

`InferAttributes<User>` describes a database row. A DTO describes an API contract.
They drift on purpose:

- `password` is on the model and must never be on a `UserOutput`
- `RegisterUserInput` has no `id`, `created_at` or `is_active` — the server sets those
- renaming a column shouldn't silently change your JSON response

Typing a route's response as the model is the single easiest way to leak a password
hash. An explicit output type makes that leak a compile error instead.

## Naming

- `...Input` — what a use case accepts
- `...Output` — what a use case returns, and what the controller serialises
- `...Data` — internal shapes passed to a repository

Keep them free of optional-everything. If two use cases need genuinely different
inputs, write two types rather than one type with five optional fields.
