import { Sequelize, type Options } from 'sequelize'
import { getConfig } from '../config/config'
import { SequelizeStorage, Umzug } from 'umzug'
import path from 'node:path'

const sequelize = new Sequelize(getConfig().database as Options)

const MIGRATION_TEMPLATE = `
    import type { Migration } from '../umzug'

    export const up: Migration = async ({ context: sequelize }) => {
      await sequelize.getQueryInterface()
    }

    export const down: Migration = async ({ context: sequelize }) => {
      await sequelize.getQueryInterface()
    }
`
export const migrator = new Umzug({
  migrations: {
    glob: ['migrations/*.ts', { cwd: __dirname }]
  },
  create: {
    folder: path.join(__dirname, 'migrations'),
    template: filepath => [[filepath, MIGRATION_TEMPLATE]]
  },
  context: sequelize,
  storage: new SequelizeStorage({
    sequelize,
    tableName: 'sequelize_migrations'
  }),
  logger: console
})

export type Migration = typeof migrator._types.migration
