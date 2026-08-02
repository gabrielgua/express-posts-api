# shared/types/

Type declarations with no runtime counterpart — ambient types and augmentation of
third-party modules.

## What goes in here

    express.d.ts       augment express's Request with your auth context
    environment.d.ts   typed NODE_ENV and friends, if you add them

The one you will almost certainly need, once `authenticate` middleware exists:

    declare global {
      namespace Express {
        interface Request {
          user?: { id: string; profile_id: string }
        }
      }
    }

    export {}

Without this, `req.user` is a type error at every call site, and the usual workaround
— casting `req as any` in each controller — throws away type safety exactly where
untrusted input enters the system.

The trailing `export {}` is required: it makes the file a module, which is what allows
`declare global` to work.

## What must NOT go here

- DTOs. Those are contracts owned by a module and live in that module's `dtos/`.
- shared _interfaces between your own layers_ — if only `posts` uses it, it goes in
  `modules/posts/`.

This folder is for describing code you don't own. Types you do own live next to the
code that owns them.
