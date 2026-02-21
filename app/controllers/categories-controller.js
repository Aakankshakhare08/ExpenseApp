const Category = require('../models/category-model')
const categoriesCltr = {}


categoriesCltr.list = async(req,res) => {
   try{ 
    const categories = await Category.find()
    res.json(categories)
   }catch(err){
     console.log(err)
     res.status(500).json({notice: 'internal server error'})
   }
}

categoriesCltr.create = async (req,res) => {
    const errors = validationResult(req)
   if(!errors.isEmpty()){
     return res.status(400).json({errors: errors.array()})
   }
   const body = req.body
   const category = new Category(body)
   try{
     await category.save()
     res.status(201).json(category)
    }catch(err){
      console.log(err)
      res.status(500).json({notice: 'Internal server error'})  
   }
}
/*categoriesCltr.list = (req,res) => {
    Category.find()
       .then((categories) => {
         res.json(categories)
       })
       .catch((err) => {
        res.json(err)
       })
} 
categoriesCltr.create = (req,res) => {
        const body = req.body //const { body } = req
        const c1 = new Category()
        c1.name = body.name
        c1.save()
        .then((cat) => {
            res.json(cat)
        })
        .catch((err) =>{
            res.json(err)
        })
    
} 

categoriesCltr.update = (req,res) => {
      const id = req.params.id
      const body = req.body
      Category.findByIdAndUpdate(id,body, { new: true, runValidators: true })
      .then((cat) => {
          res.json(cat)
      })
      .catch((err)=>{
          res.json(err)
      })
    
} */

categoriesCltr.update = async(req,res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }
    const id = req.params.id
    const body = req.body
    try{
     const category = await Category.findByIdAndUpdate(id,body,{new:true})
     res.json(category)
    } catch(err){
       console.log(err)
       res.status(500).json({notice: 'Invalid server error'})
    }
}

categoriesCltr.destroy = async(req,res) => {
    const id = req.params.id
    try{
        const category = await Category.findByIdAndDelete(id)
        res.json(category)
    } catch(err){
        console.log(err)
        res.status(500).json({notice: 'Internal server error'})
    }
}

/*categoriesCltr.destroy =(req,res) => {
       const id = req.params.id
        Category.findByIdAndDelete(id)
        .then((cat) =>{
            res.json(cat)
        })
        .catch((err) => {
            res.json(err)
        })
    
} */
module.exports = categoriesCltr