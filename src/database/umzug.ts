import { Sequelize, type Options } from 'sequelize'
import { getConfig } from '../config/config'
import { SequelizeStorage, Umzug } from 'umzug'

const sequelize = new Sequelize(getConfig().database as Options)

export const migrator = new Umzug({
  migrations: {
    glob: ['database/migrations/*.ts', { cwd: __dirname }]
  },
  context: sequelize,
  storage: new SequelizeStorage({
    sequelize,
    tableName: 'sequelize_migrations'
  }),
  logger: console
})

export type Migration = typeof migrator._types.migration
