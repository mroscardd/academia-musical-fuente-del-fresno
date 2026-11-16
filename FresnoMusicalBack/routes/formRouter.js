import express from 'express'
import { FormController } from '../controllers/formController.js'
export const formRouter = express.Router()

/*================================
            /form   
================================*/


formRouter.post('/', FormController.sendEmail)

