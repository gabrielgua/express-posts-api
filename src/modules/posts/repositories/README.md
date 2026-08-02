# posts/repositories/

The only code in this module that imports the `Post` model.

Expected file:

    post.repository.ts

Intent-named methods:

    findById(id: string)
    findPublished(options: PageOptions)
    findByProfileId(profileId: string, options: PageOptions)
    create(data: CreatePostData, tx?: Transaction)
    update(id: string, data: UpdatePostData, tx?: Transaction)
    destroy(id: string, tx?: Transaction)

## Notes for this module

- Return `{ rows, count }` from listing methods (`findAndCountAll`) so callers can
  build pagination without a second query.
- `content` is `TEXT`. List endpoints should not select it — expose a projection that
  returns `title`/`description` only, or you will ship whole articles in every feed
  response.
- Order explicitly (`ORDER BY created_at DESC, id DESC`). Without a tiebreaker,
  paginated results can repeat or skip rows, and `created_at` is only second-precise
  in this schema so ties are likely.
- Eager-loading the author lives here, not in the use case.

See `modules/users/repositories/README.md` for the full layer contract.
