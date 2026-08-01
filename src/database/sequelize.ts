import { Sequelize } from 'sequelize-typescript'
import { getConfig } from '../config/config'
import type { Options } from 'sequelize'

const sequelize = new Sequelize({
  ...(getConfig().database as Options),
  models: [__dirname + '/../models']
})

export default sequelize
