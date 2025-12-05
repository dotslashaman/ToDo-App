const express = require("express");
const app = express();
const {createTodo} = require('./types')
const {updateTodo} = require('./types');

app.use(express.json());
const port = 3000;

app.post("/postTodo",(req,res) => {
    const createPayload = req.body;
    const parsePayload = createTodo.safeParse(createPayload);
    if(!parsePayload.success){
        res.status(400).json({
            msg : "Check your input again"
        })
        return;
    }


    
})

app.get("/getTodo",(req,res) => {
    res.send("yes, its working")
})

app.post("/markComplete",(req,res) => {
    const createPayload = req.body;
    const parsePayload = updateTodo.safeParse(createPayload);

    if(!parsePayload.success){
        res.status(400).json({
            msg : "Wrong inputs, check again"
        })  
        return;
    }
})



// Syntax: app.listen(portNumber, [callback])
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});