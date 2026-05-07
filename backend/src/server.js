// Requerir módulos
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import routerVeterinarios from './routers/veterinario_routes.js'

// Inicializaciones
const app = express()
dotenv.config()

// Configuraciones


// Middlewares
app.use(express.json())
app.use(cors())

// Variables Globales
app.set('port', process.env.PORT || 3000)


// Rutas
app.get('/',(req,res)=> res.send("Server On"))

app.use("/api", routerVeterinarios) //http://localhost:3000/api/registro


// Exportar la instancia de express por medio de app
export default app
