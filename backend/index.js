
const express = require("express");
const connectMongoDb = require("./connection");
require('dotenv').config();

const userRoutes = require('./Routes/user');
const notesRoutes = require('./Routes/notes');
const aiRoutes = require("./Routes/ai");

const cors = require('cors');
const PORT = process.env.PORT;

const app = express();
// connect mongodb

connectMongoDb('mongodb://127.0.0.1:27017/ai-journal').then(()=> console.log('mongodb connected'))

app.get('/', (req, res) => {
    return res.send("hello from homepage")
})
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/ai", aiRoutes)

app.listen(PORT, ()=> console.log(`server started at the port ${PORT}`));