const Expense = require('../models/expense-model')
const expensesCltr = {}
//const validationResult = require('express-validator')

expensesCltr.list = (req,res) => {
      Expense.find()
      .then((expense) => {
          res.json(expense)
      })
      .catch((err) => {
          res.json(err)
      })
    
}

expensesCltr.create = (req,res) => {
    const errors= validationResult(req)
    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
      const body = req.body
      const exp = new Expense(body)
      exp.save()
      .then((expObj) => {
          res.json(expObj)
      })
      .catch((err) => {
          res.json(err)
      })
    
}

expensesCltr.update = (req,res) => {
       const id = req.params.id
       const body = req.body
       Expense.findByIdAndUpdate(id,body, { new: true, runValidators: true})
       .then((exp) => {
           res.json(exp)
       })
       .catch((err) => {
           res.json(err)
       })
    
}

expensesCltr.destroy = (req,res) => {
        const id = req.params.id
        Expense.findByIdAndDelete(id)
        .then((exp) => {
            res.json(exp)
        })
        .catch((err) => {
            res.json(err)
        })
    
}

module.exports = expensesCltr