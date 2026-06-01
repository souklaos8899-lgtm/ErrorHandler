const express = require('express')
const router = express.Router()

const{getTodos,getTodosById,createTodo,updateTodo,deleteTodo} = require('../controllers/todoController')

router.get('/', getTodos)
router.get('/:id', getTodosById)
router.post('/', createTodo)
router.put('/:id', updateTodo)
router.delete('/:id', deleteTodo)

module.exports = router