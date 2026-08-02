# shared/

Code used by **more than one module** and owned by none of them.

The bar for putting something here is deliberately high. "Shared" is where
architectures go to rot: every file here is one that every module is coupled to, and
that no module is responsible for. Duplicating a small helper in two modules is
usually cheaper than a premature abstraction here.

## Belongs here

- `errors/` — the error types every layer throws and the HTTP handler maps
- `middlewares/` — cross-cutting express middleware (error handling, auth, logging)
- `types/` — ambient declarations and express type augmentation

Good candidates to add later: a `pagination/` helper, a mailer client, a storage
client for avatar uploads.

## Does NOT belong here

- **business rules of any kind.** If it knows what a `User` or a `Post` is, it belongs
  in that module, however tempting the reuse.
- infrastructure that already has a home — Sequelize setup lives in `src/database/`,
  configuration in `src/config/`.
- a `utils.ts` grab bag. Name folders after what they do; a file that means "things I
  couldn't place" will collect exactly that.

## Direction of dependencies

`shared/` never imports from `modules/`. If you need it to, the thing you are writing
is not shared — it is a module's job wearing a disguise.
