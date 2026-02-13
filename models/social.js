const mongoose = require('mongoose')



const TypesSchema = new mongoose.Schema({
    facebook:{
        type:String
    },
    linkedin:{
        type:String
    }
})
const SocialSchema = new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    phone:{
        type:Array
    },
    scialmedia:[TypesSchema]

})


const Scoial = mongoose.model('Social',SocialSchema)
module.exports = Scoial