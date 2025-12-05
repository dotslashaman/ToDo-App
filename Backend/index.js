const express = require("express");
const app = express();

app.use(express.json());
const port = 3000;

app.post("/postTodo",(req,res) => {
    
})

app.get("/getTodo",(req,res) => {
    res.send("yes, its working")
})

app.post("/markComplete",(req,res) => {

})

// Syntax: app.listen(portNumber, [callback])
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});