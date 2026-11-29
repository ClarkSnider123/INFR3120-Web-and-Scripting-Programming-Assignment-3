let express = require('express');
let router = express.Router();

// connect my router with my model
let Game = require('../models/game');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const GameList = await Game.find();
        res.render('Games/list',{
            title:'Games',
            GameList:GameList
        })
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
        })
    }
})
/* Create Operation */
router.get('/add',async(req,res,next) => {
    try{
        res.render('Games/add',{
            title:'Add Game'
        });
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
      })
    }
});
router.post('/add',async(req,res,next) => {
    try{
        let newGame = Game({
            "name":req.body.name,
            "author":req.body.author,
            "published":req.body.published,
            "description":req.body.description,
            "timeToComplete":req.body.timeToComplete,
            "price":req.body.price
        });
        Game.create(newGame).then(() => {
            res.redirect('/games');
        })
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
      })
    } 
});

/* Update Operation */
router.get('/edit/:id',async(req,res,next) => {
    try{
        const id = req.params.id;
        const gameToEdit = await Game.findById(id);
        res.render('Games/edit',{
            title:'Edit Game',
            Game:gameToEdit
        })
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
      })
    } 
})
router.post('/edit/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        let updatedGame = Game({
            "_id":id,
            "name":req.body.name,
            "author":req.body.author,
            "published":req.body.published,
            "description":req.body.description,
            "timeToComplete":req.body.timeToComplete,
            "price":req.body.price
        });
        Game.findByIdAndUpdate(id,updatedGame).then(() => {
            res.redirect('/games');
        })
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
      })
    } 
})
/* Delete Operation */
router.get('/delete/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        Game.deleteOne({_id:id}).then(() => {
            res.redirect('/games');
        })
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
      })
    }
})

module.exports = router;