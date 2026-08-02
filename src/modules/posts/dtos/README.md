# posts/dtos/

Plain types for what goes in and out of this module's use cases.

Expected file:

    post.dto.ts

    export interface CreatePostInput {
      profile_id: string
      title: string
      description: string
      content: string
    }

    export interface PostSummary {
      id: string
      title: string
      description: string
      created_at: Date
    }

    export interface PostDetail extends PostSummary {
      content: string
      author: { username: string; avatar_url: string | null } | null
    }

## Notes for this module

- Two output types, not one. `PostSummary` is what a feed returns; `PostDetail` adds
  the `TEXT` body. This is the type-level counterpart to not selecting `content` in
  list queries — if the type has no `content`, no one can accidentally return it.
- `author` is `| null` only if you settle the `profile_id` nullability question in
  favour of posts outliving their authors. Let this type record whichever decision you
  make — it should not be ambiguous in the code.
- Never accept `is_published` in `CreatePostInput` if you later add drafts; publishing
  is its own use case with its own rules.

See `modules/users/dtos/README.md` for the full layer contract.
