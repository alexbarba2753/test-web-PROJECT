import Veterinario from "../models/Veterinario.js"

const registro = async (req,res)=>{
    try {
    // Paso 1
    const {email, password} = req.body
    // Paso 2
    if (Object.values(req.body).includes("")) return res.status(400).json({msg:"Todos los campos son obligatorios"})
    const verificarEmailBDD = await Veterinario.findOne({email})
    if (verificarEmailBDD) return res.status(400).json({msg:"Lo sentimos, el email ya se encuentra registrado"})
    // Paso 3
    const nuevoVeterinario = new Veterinario(req.body)
    nuevoVeterinario.password = await nuevoVeterinario.encryptPassword(password)
    await nuevoVeterinario.save()
    // Paso 4
    res.status(200).json({msg:"Usuario registrado"})
    } catch (error){
        console.log(error)
        res.status(500).json({msg:`❌ Error en el servidor - ${error}`})
    }
}

export {
    registro
}