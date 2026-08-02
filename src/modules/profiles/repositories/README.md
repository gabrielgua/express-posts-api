# profiles/repositories/

The only code in this module that imports the `Profile` model.

Expected file:

    profile.repository.ts

Intent-named methods:

    findByUsername(username: string)
    findByUserId(userId: string)
    existsWithUsername(username: string)
    create(data: CreateProfileData, tx?: Transaction)
    update(id: string, data: UpdateProfileData, tx?: Transaction)

## Notes for this module

- `findByUserId` returns at most one row — the unique constraint on `user_id`
  guarantees it. Return `Profile | null`, never an array.
- Eager-loading decisions belong here. If a caller needs the owning user,
  expose `findByUsernameWithUser()` rather than letting the use case pass `include`.
- Accept an optional transaction: profile creation usually runs inside the
  registration transaction owned by another use case.

See `modules/users/repositories/README.md` for the full layer contract.
