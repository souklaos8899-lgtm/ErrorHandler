const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'กรุณากรอก title'],
            trim: true,
            maxlength: [120, "ยาวเกีนไป"]
        },

        description: {
            type: String,
            defautl: ''
        },

        status: {
            type: String,
            enum: ["pending", "done"],
            default: 'pending'
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model('Todo', TodoSchema) 