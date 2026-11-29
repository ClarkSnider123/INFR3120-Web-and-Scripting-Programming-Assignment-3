const mongoose = require("mongoose");

let gameModel = mongoose.Schema({
    name: String,
    author:String,
    published:String,
    description:String,
    timeToComplete:String,
    price:Number
},
{
    collection:"games"
});
module.exports=mongoose.model('Game',gameModel);
