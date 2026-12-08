import express from "express";

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/api/hello", (rep,res) =>{
    res.json({message: "hello from the serveer"});
});

app.listen(3000, () => console.log("http://localhost:3000"));