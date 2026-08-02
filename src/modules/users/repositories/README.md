# users/repositories/

**The persistence layer.** The only place in this module allowed to import a Sequelize
model. Everything above it works with plain data.

## What goes in here

    user.repository.ts

Methods named for the _intent_, not the query:

    export const userRepository = {
      findByEmail: (email: string) => User.findOne({ where: { email } }),
      existsWithEmail: (email: string) => User.count({ where: { email } }).then(Boolean),
      create: (data: CreateUserData, tx?: Transaction) => User.create(data, { transaction: tx })
    }

`findByEmail` is a good name. `findOneWhere` is not — that is just Sequelize with
extra steps, and it lets query logic leak upward.

## This layer owns

- every `findOne` / `findAll` / `create` / `update` / `destroy`
- `include` and eager-loading decisions
- mapping model instances to DTOs (in particular: dropping `password`)
- accepting an optional transaction from the use case and passing it through

## This layer must NOT contain

- business rules — "is this email allowed?" is a use-case question; "does this email
  exist?" is a repository question. Answer the second, never the first.
- HTTP concepts
- opening its own transactions — the use case owns that boundary

## Why bother, when Sequelize models are already an abstraction

Because the model is an abstraction over _a table_, not over _your intent_. Funnelling
access through here means: query changes stay in one file, use-case tests can swap in
a fake without a database, and the `password`-stripping rule has exactly one place to
live instead of being repeated at every call site.
