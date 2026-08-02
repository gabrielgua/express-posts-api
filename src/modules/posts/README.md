# modules/posts/

Owns **content**: writing, publishing and reading posts.

Backed by the `Post` model (`src/models/Post.ts`), authored by a profile.

## Belongs here

- drafting, editing and deleting a post
- publishing / unpublishing (`is_published`)
- listing and paginating posts, by author or globally
- feed and search queries over post content

## Does NOT belong here

- who the author _is_ — this module holds a `profile_id` and nothing more. To render
  an author's name, call a use case from `modules/profiles/`.
- account or credential concerns

## Authorship, and a decision you still owe

`posts.profile_id` is currently **nullable with `ON DELETE SET NULL`** in the
migration, while `Post` declares `@AllowNull(false)`. Those contradict each other, and
this module is where the answer belongs:

- **posts outlive their author** -> nullable + `SET NULL`, and every use case here must
  handle an authorless post (render "deleted user")
- **posts die with their author** -> `NOT NULL` + `CASCADE`, and the null case never
  exists

Pick one, then make the model and the migration agree. Until then, treat any code in
this module that assumes a non-null author as a latent bug.

## Layer folders

Same four layers as every module. See `modules/users/*/README.md` for the full rules.
