const Todo = require('../models/Todo')
const asyncHandler = require('../middleware/asyncHandler')

const getTodos = asyncHandler(async(req, res) => {

    const todo = await Todo.find()
    res.status(200).json({
        success: true,
        count: todo.length,
        data: todo        
    })
})

const getTodosById = asyncHandler(async(req, res, next) => {

    const todo = await Todo.findById(req.params.id)

    if(!todo){
        const error = new Error(`ไม่พบ todo:id ${req.params.id}`)
        error.statusCode = 404
        return next(error)
    }

    res.status(200).json({
        success: true,
        data: todo
    })
})

const createTodo = asyncHandler(async(req, res) => {
    
    const todo = await Todo.create(req.body)
    
    res.status(201).json({
        success: true,
        data: todo
    })
})


const updateTodo = asyncHandler(async(req, res, next) => {
    const todo = await Todo.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true 
        }
    )

    if(!todo){
        const error = new Error(req.params.id)
        error.statusCode = 404
        return next(error)
    }

    res.status(200).json({
        success: true,
        message: 'แก้ไขสำเร็จ',
        data: todo
    })
})


const deleteTodo = asyncHandler(async(req, res, next) => {
    const todo = await Todo.findByIdAndDelete(req.params.id)


    if(!todo){
        const error = new Error(req.params.id)
        error.statusCode = 404
        return next(error)
    }

    res.status(200).json({
        success: true,
        message: 'ลบสำเร็จ',
        data: todo
    })
})


module.exports = {
    getTodos,
    getTodosById,
    createTodo,
    updateTodo,
    deleteTodo
}