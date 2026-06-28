const express = require('express');
const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());

let rollNo = 0;
let studentData = [];

app.post('/insert', (req, res) => {
    const { name, email, course, from, to } = req.body;
    // Process the form data (e.g., save to database)
    rollNo++;
    const student = { rollNo, name, email, course, from, to };
    studentData.push(student);
    console.log('Received Data:', { name, email, course, from, to });
   
    res.json({
        message: "Form submitted successfully",
        rollNo
    });
});

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.get('/:rollNo', (req, res) => {

    const id = Number(req.params.rollNo);

    const student = studentData.find(u => u.rollNo === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);

});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
