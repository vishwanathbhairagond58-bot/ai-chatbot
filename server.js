const express = require('express');

const app = express();
app.use(express.json());
app.get("/api/notes", (req, res)=>
{
    res.send("Madan is geniues person");
});

app.listen(5000, ()=>
{
    console.log("The server is running successfully at port 5000");
});