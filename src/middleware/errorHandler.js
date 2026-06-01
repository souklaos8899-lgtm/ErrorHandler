


const errorHandler = (err, req, res, next) => {


    let error = {...err}
    error.message = error.message

    console.error('❌ Error:', err.message)


    if(err.name === 'CastError'){    //CastError เกิดตอน ObjectId ผิด  
        error.message = `ไม่พบข้อมูน id: ${err.value}`   //err.value สี่งที่ส่งมา
        error.statusCode = 404  
    }

    if(err.name === 'ValidationError'){         //เกิดตอนข้อมูลไม่ผ่าน schema validation
        const message = Object.values(err.errors).map(e => e.message)    // object.value เอา “ค่าทั้งหมด” ใน object ออกมาเป็น array
        error.message = message.join(', ')
        error.statusCode = 404
    }

    if(err.code === 11000){    //MongoDB ใช้ code 11000 เวลาข้อมูลซ้ำ
        const field = Object.keys(err.keyValue)[0]   //เอาชื่อ field ที่ซ้ำออกมา
        error.message = `${field} นี้มีในระบบแล้ว`
        error.statusCode = 400
    }
    

    if(err.name === 'JsonWebTokenError'){           //Token ผิด
        error.message = 'Token ไม่ถืกต้อง' 
        error.statusCode = 401
    }

    if(err.name === 'TokenExpiredError'){               //token หมดอายุ
        error.message = 'Token หนดอายุแล้ว กรุณา login ให่ม'
        error.statusCode = 401
    }

    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message ||   'เกิดข้อผิดพลาดใน Server'
    })
}

module.exports = errorHandler