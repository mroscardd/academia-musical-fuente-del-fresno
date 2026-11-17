import { createFormSchema } from '../schemes/formScheme.js'
import { z } from 'zod'
import { Resend } from 'resend';

export class FormController {
    static async sendEmail(req, res) {
        try {
        const result = createFormSchema.safeParse(req.body)
        
        if (!result.success) {
            return res.status(400).json({
                error: "Datos no válidos",
                detalles: z.treeifyError(result.error)
            })
        }
        const { fullName, phone, message } = result.data
        const resend = new Resend(process.env.RESEND_API_KEY);

        const { data, error } = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: 'musicafuentedelfresno@gmail.com',
        subject: `${fullName} quiere información`,
        html: `
            <h2>Nombre: ${fullName}</h2>
            <h3>Teléfono: ${phone}</h3>
            <p>${message}</p>
            `

        });

        if (error) {
            return res.status(500).json({ error: "Error al enviar el correo", details: error });
        }

        return res.status(200).json({ 
        success: true, 
        message: "Notificación enviada correctamente",
        data 
        })

        } catch (error) {
            console.log(error)
            return res.status(500).json({ error: "Problema interno del servidor" })
        }
    }
}