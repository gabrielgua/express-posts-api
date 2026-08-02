# modules/profiles/

Owns the **public identity** of a user: the display data other people see.

Backed by the `Profile` model (`src/models/Profile.ts`), one row per user.

## Belongs here

- creating a profile for a newly registered user
- editing display data: `username`, `first_name`, `last_name`, `avatar_url`
- looking a profile up by username
- avatar upload orchestration (the storage client itself lives in `src/shared/`)

## Does NOT belong here

- credentials, email, account state — that is `modules/users/`
- a person's posts — `modules/posts/` owns those, and reaches them through a use case
  exported from here, never by querying `profiles` directly

## The one-to-one, in practice

`profiles.user_id` is `NOT NULL` and unique: a profile cannot exist without a user,
and a user has at most one. So:

- creating a profile always happens _after_ a user exists, and needs its `user_id`
- registration + profile creation should share one transaction, owned by whichever
  use case starts the flow
- deleting a user cascades here automatically — do not hand-delete profiles first

## Layer folders

Same four layers as every module. See `modules/users/*/README.md` for the full rules;
the notes in this module's folders cover only what differs.
