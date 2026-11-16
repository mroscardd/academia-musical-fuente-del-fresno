import express from 'express'
import { connectDB } from './config/connection.js'
import { formRouter } from './routes/formRouter.js'



const app = express()

const PORT = 3000

app.use(express.json())
app.use( '/form', formRouter )

async function startServer() {
    try {
        await connectDB()

        app.listen(PORT, () => {
            console.log("puerto: " + PORT)
        })
    } catch (error) {
        console.error('Error al iniciar la aplicación:', error)
        process.exit(1)
    }
}

startServer()
  