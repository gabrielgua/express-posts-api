# users/use-cases/

**The business logic layer.** One file per business operation — the thing a product
person would name in a sentence: "a user registers", "a user changes their password".

## What goes in here

One file per use case, named `verb-noun.ts`:

    register-user.ts
    authenticate-user.ts
    change-password.ts
    deactivate-account.ts

Each file exports a single function taking a DTO in and returning a DTO out:

    import type { RegisterUserInput, UserOutput } from '../dtos/user.dto'

    export const registerUser = async (input: RegisterUserInput): Promise<UserOutput> => {
      // rules, orchestration, transactions
    }

If a use case grows helpers only it uses, promote it to a folder:

    register-user/
      index.ts
      register-user.spec.ts
      password-policy.ts

## This layer owns

- business rules and invariants ("email must be unique", "password min 8 chars")
- orchestration across repositories, and transaction boundaries
- deciding _what_ happens — including throwing domain errors from `shared/errors/`

## This layer must NOT contain

- `req`, `res`, `next`, status codes, headers — it must be callable from a CLI,
  a queue worker or a test with no HTTP involved
- imports from `sequelize` or `src/models/` — go through `../repositories/`
- SQL, `findOne`, `where` clauses, `include` — same reason

## Why the restrictions

These two rules are what make the layer testable without a running server or a
database, and what let you swap the delivery mechanism (REST -> GraphQL, jobs)
without rewriting any rules. Every leak of `req` or a model into this folder costs
you exactly that.

## Transactions

When one use case writes to more than one table, it owns the transaction and passes
it down to each repository call — the repositories should accept one, never open
their own.
