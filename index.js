const express = require("express");

const app = express();
const userRoutes = require('./routes/userRoutes');



app.get("/", (req, res)=>{
    res.send("This is the home page of the backend");
})



app.use(express.json());
app.use("/api/users", userRoutes);

app.listen(3000, ()=>{
    console.log("Server started at port 3000");
})

