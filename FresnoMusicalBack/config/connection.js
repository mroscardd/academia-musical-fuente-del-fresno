import { MongoClient } from 'mongodb'


const url =  'mongodb://localhost:27020/'
const client = new MongoClient(url)

let db

export async function connectDB() {

    try {
        await client.connect()

        console.log('¡Conectado con éxito a MongoDB!')

        db = client.db('fresnodb')
        
    } catch (error) {
        console.error('Problema de conexión: ', error)
    }    

}

export function getDB() {
    return db 
}
