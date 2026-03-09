
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import Idea from './models/Idea.js'

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/ideas')
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log("MongoDB error:",err))

app.get('/ideas', async (req,res)=>{
const ideas = await Idea.find()
res.json(ideas)
})

app.post('/ideas', async (req,res)=>{
const idea = new Idea(req.body)
await idea.save()
res.json(idea)
})

app.post('/vote/:id', async (req,res)=>{

const idea = await Idea.findById(req.params.id)

if(!idea.voters.includes(req.body.user)){
idea.votes +=1
idea.voters.push(req.body.user)
await idea.save()
}

res.json(idea)
})

app.listen(5000,()=>{
console.log("Server running on port 5000")
})
