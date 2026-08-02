# posts/use-cases/

Business operations on content. One file per operation, `verb-noun.ts`, DTO in and
DTO out. No `req`/`res`, no Sequelize.

Expected files:

    create-post.ts
    update-post.ts
    publish-post.ts
    unpublish-post.ts
    delete-post.ts
    list-published-posts.ts
    get-post.ts

## Rules that live here

- **who may edit** — only the authoring profile. The rule is expressed here; `http/`
  only supplies the caller's identity.
- **what "published" means** — note that `is_published` currently defaults to `true`,
  so a post is live the moment it is created. If you want drafts, that default is
  wrong and should change in both the model and the migration.
- **visibility** — anonymous readers see published posts only. Make that an explicit
  parameter of the listing use case rather than a filter buried in a repository, so
  it is impossible to call the "list" path and accidentally leak drafts.

## Reading vs writing

Listing and feed use cases will be your hot path. It is fine for a read use case to be
a thin pass-through to one repository call — resist adding a layer of mapping just to
look symmetrical with the write side.

See `modules/users/use-cases/README.md` for the full layer contract.
