import express from "express"

const app = express();

app.post("/", (req, res) => {
    console.log("Hi there!");
}
)
app.listen(3000);