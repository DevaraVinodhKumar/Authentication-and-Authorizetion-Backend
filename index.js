const express = require("express"); 
const jwt = require('jsonwebtoken');
const { connect } = require("./database/db");
const { userRouter } = require("./routes/User.router");

const app = express();

app.use(express.json());

app.use("/",userRouter);


//Get router
app.get("/movies", (req,res) =>{
    const { token } = req.query
    jwt.verify(token, "secret", (error,decoded) => {
      if(decoded){
        res.status(200).send("Movie Data")
      }else{
        res.status(400).send({error:error.message})
      }
    })
//    if(req.query.token === "abc123"){
//      res.send("Movie Data")
//    }else{
//      res.send("Not Authorized")
//    }
})

app.listen("8000", async () =>{
    try {
        await connect;
        console.log("This is connected database");
    } catch (error) {
        console.log("error",error)
    }
    console.log("This is my server 8000")
})