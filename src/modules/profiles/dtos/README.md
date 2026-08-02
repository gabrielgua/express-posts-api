# profiles/dtos/

Plain types for what goes in and out of this module's use cases.

Expected file:

    profile.dto.ts

    export interface CreateProfileInput {
      user_id: string
      username: string
      first_name: string
      last_name: string
    }

    export interface ProfileOutput {
      username: string
      first_name: string
      last_name: string
      avatar_url: string | null
    }

## Notes for this module

- `ProfileOutput` is the shape strangers see. Deliberately omit `id` and `user_id` —
  exposing them links a public profile to an internal account id for no benefit.
- `UpdateProfileInput` should have every field optional (a PATCH), while
  `CreateProfileInput` should have none optional. Two types, not one.
- Keep `avatar_url` as `string | null`, matching the column. Don't widen it to
  `string | undefined` — `null` and "not provided" mean different things in a PATCH.

See `modules/users/dtos/README.md` for the full layer contract.
