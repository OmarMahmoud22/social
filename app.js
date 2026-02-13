require('dotenv').config()
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const port = process.env.PORT || 3000
const Scoial = require('./models/social')
app.use(express.json())

async function main() {
    try{
       await mongoose.connect(process.env.MONGODB_URL)
       console.log("connected")
    }
    catch(error){   
    console.log(error)
    }
    
}
main()

app.post('/api/contacts',async(req,res)=>{
    try{
        const {fullname,phone,scialmedia} = req.body
        if (!fullname || !phone || !scialmedia) return res.status(400).json({
            msg:"must send all data"
        })
        const social = await Scoial.create({fullname,phone,scialmedia})
        res.status(201).json({
            msg:"created",
            data:social
        })
    }
    catch(error){
        console.log(error)
        res.status(500).json({
            error:TypeError
        })
    }
})


app.get('/api/contacts',async(req,res)=>{
    try{

    const social = await Scoial.find()
    res.status(201).json({
        msg:"posted",
        data:social
    })
    }
    catch(error){
        console.log(error)
        res.status(500).json({
            msg:"error"
        })
    }

})








app.listen(port,()=>{
    console.log(`listend with ${port}`)
})