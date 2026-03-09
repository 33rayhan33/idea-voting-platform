
import mongoose from 'mongoose'

const ideaSchema = new mongoose.Schema({

title:String,
desc:String,
votes:{type:Number,default:0},
voters:[String]

})

export default mongoose.model("Idea",ideaSchema)
