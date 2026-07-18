import express, { json } from "express";
import dotenv from "dotenv";
dotenv.config()
const app = express();
const port = process.env.PORT ?? 3000
app.use(express.json());
app.get("/", (req, res) => {
    res.send("welcome to nodejs")
} );
const students = [] 
//Create(Post)app.post
//Read(get all student from the database/ get one student)app.get
//Update(to update an existing student)app.put or app.patch
//Delete(delete an existing profile)app.delete

app.post("/create-student", (req, res) => {
    const {firstname, lastname, gender, course, level, status} = req.body;
    const addNewStudent = {
        id: Date.now(), 
        firstname,
        lastname,
        gender,
        course,
        level,
        status
    }
    students.push(addNewStudent)
    res.status(201).json({
        success: true,
        message: "student profile created successfully",
        data: addNewStudent,
    })
});

app.get("/get-all-students", (req, res) => {
    res.status(200).json({
        success: true,
        message: "All students fetched",
        data: students
    })
})











app.listen(port, ()=> console.log(`Server is running on port ${port}`))