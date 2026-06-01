const mongoose = require('mongoose')

const ConnectDB = async (req, res, next) => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`เชื่อมต่อ database สำเร็จ ${conn.connection.host}`)
    }catch{
        console.log('เชื่อมต่อผีดพาด')
        process.exit(1)
    }
}

module.exports = ConnectDB