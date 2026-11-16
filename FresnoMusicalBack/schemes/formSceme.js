import { z } from 'zod'

export const createFormSchema = z.object({
  fullName: z.string({
    required_error: "El nombre de usuario es obligatorio",
  }).min(3, "Debe tener al menos 3 caracteres"),
  
  phone: z.string().regex(
    /^\+?[1-9]\d{1,14}$/, 
    "El formato del número de teléfono no es válido (ej. formato E.164)"
  ),
  
  message: z.string().min(5, "Debe tener al menos 3 caracteres")
});