import mongoose from 'mongoose'
import ENVIRONMENT from './environment.config.js'
/* 
mongodb://localhost:27017/UTN_TN_SEPTIEMBRE_SLACK
*/

async function connectMongoDB() {
    try{
        await mongoose.connect(ENVIRONMENT.MONGO_DB_CONNECTION_STRING, {
        /*      useNewUrlParser: true, 
            useUnifiedTopology: true,  */
            timeoutMS: 3000 //10s
        })
        console.log('Conexion con MongoDB fue exitosa')
        console.log('Su PC se destruira en 3... 2... 1...')
    }
    catch(error){
        console.error('La conexion con MongoDB fallo')
        console.log(error)
    }
}


export default connectMongoDB