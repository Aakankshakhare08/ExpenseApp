const Category = require('../models/category-model') 
const categoryValidationSchema = {
    name: {
        notEmpty: {
            errormessage: 'Category is required'
        }
    },
   /* custom: {
        options: async function(value){
            const category = await Category.findOne({ category: value})
            if(!category){
                return true
            } else{
                throw new error('Category already exist');
                
            }
        }
    } */
}

module.exports = categoryValidationSchema