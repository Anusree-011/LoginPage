import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import EmployeeModel from "./models/EmployeeModel.js";


const app= express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017")
.then(() => console.log("Connected to MongoDB"))
.catch((error) => console.log(error));

app.post("/register", (req, res) => {
    const { name, email, password, role } = req.body;
    EmployeeModel.findOne({ email })
    .then(user => {
        if(user){
            res.status(400).json({message: "User already exists"});
        } else {
            EmployeeModel.create({ name, email, password, role })
            .then((employee) => res.json({message: "Registration successful", employee}))
            .catch((error) => res.status(400).json(error));
        }
    })
    .catch((error) => res.status(400).json(error));
});
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    EmployeeModel.findOne({ email })
    .then(user => {
        if(user && user.password === password){
            res.json({ message: "Login successful", user });
        } else {
            res.status(401).json({ message: "Invalid credentials" });
        }
    })
    .catch((error) => res.status(400).json(error));
});

app.listen(3000, () => console.log("Server is running on port 3000"));