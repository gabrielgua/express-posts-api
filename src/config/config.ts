import config from 'config'
import type { Dialect } from 'sequelize'

interface Config {
  server: {
    port: number
    host: string
  }
  database: {
    dialect: Dialect
    host: string
    port: number
    username: string
    password: string
    database: string
  }
}

export const getConfig = (): Config => {
  return {
    server: {
      port: config.get<number>('server.port'),
      host: config.get<string>('server.host')
    },
    database: {
      dialect: config.get<Dialect>('database.dialect'),
      host: config.get<string>('database.host'),
      port: config.get<number>('database.port'),
      username: config.get<string>('database.username'),
      password: config.get<string>('database.password'),
      database: config.get<string>('database.database')
    }
  }
}
