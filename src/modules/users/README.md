# modules/users/

Owns the **account**: identity, credentials and account state.

Backed by the `User` model (`src/models/User.ts`).

## Belongs here

- registering an account, verifying an email
- login / logout, password hashing, password reset, token issuing
- activating and deactivating an account (`is_active`)
- anything that reads or writes the `users` table

## Does NOT belong here

- display data — name, username, avatar. That is `modules/profiles/`.
- authorship or content. That is `modules/posts/`.

A `User` is _who you are allowed to be_; a `Profile` is _who other people see_.
Keeping them apart is why the one-to-one association exists — don't collapse them
back together by putting profile fields in this module.

## Notes specific to this module

- Passwords are never returned by a use case. Strip them in the repository or DTO,
  not in the controller, so no route can leak one by accident.
- `User.email` has a setter that lowercases on write. Do not re-implement that
  normalisation here — it belongs to the model.
- Deleting a user cascades to their profile (`ON DELETE CASCADE`). Any use case that
  deletes an account should say so explicitly in its own comments.
