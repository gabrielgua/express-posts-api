import 'source-map-support/register'
import { getConfig } from './config/config'
import app from './server'

const { port, host } = getConfig().server

app.listen(port, host, (): void => {
  console.log(`Server is running at http://${host}:${port}`)
})
