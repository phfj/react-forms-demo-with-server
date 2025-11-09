import express from "express"; // a lightweight nodejs web framework that simplifies building APIs and webservers
import cors from "cors"; // Cross-Origin Resource Sharing allows your backend to communicate with frontend apps hosted on different domain or port

const app = express(); // create instance of Express
app.use(cors()); // enables cors
app.use(express.json()); //tells Express to automatically parse incoming JSON data in request bodies (so you can access via req.body)

app.post("/submit", (req, res) => {
    //console.log("Method: ", req.method);
    //console.log("headers: ", req.headers);
    console.log("Received from data: ",  req.body); //pirnts this in the terminal
    res.json({message: "Form received successfully!"}); //express automatically stringifies (converts this JS object to JSON). It is not explicitly shown how it does it.
});

app.listen(5000, () => console.log("Server running on port 5000")); //starts server at port 5000 - once running, you can visit or send request to http://localhost:5000