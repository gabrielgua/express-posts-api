# profiles/use-cases/

Business operations on the public identity. One file per operation, `verb-noun.ts`,
taking a DTO and returning a DTO. No `req`/`res`, no Sequelize.

Expected files:

    create-profile.ts        called during registration, needs an existing user_id
    update-profile.ts
    get-profile-by-username.ts
    change-avatar.ts

## Rules that live here

- **username uniqueness** — check it here and throw a domain error, so the caller gets
  a clean 409 instead of a raw `SequelizeUniqueConstraintError` surfacing as a 500.
  The database constraint is the backstop, not the primary check.
- what a profile looks like when incomplete (which fields may be blank)
- authorisation intent — "only the owner may edit this profile". Express the rule
  here; let `http/` supply _who_ is asking.

## Note on creation

`create-profile` needs a `user_id` that already exists. Have it accept one as input
rather than looking up or creating a user itself — that keeps the dependency pointing
one way and keeps this module free of `users` internals.

See `modules/users/use-cases/README.md` for the full layer contract.
