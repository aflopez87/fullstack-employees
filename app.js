import express from "express";
const app = express();
export default app;

// TODO: this file!

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
import {
    getEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from '/db/queries/employees.js';

// GET / sends the message "Welcome to the Fullstack Employees API."
app.get('/', async (req, res, next) => {
    res.send("Welcome to the Fullstack Employees API.");
});

//  GET /employees 
app.get('/employees', async (req, res, next) => {
    try{
        const employees = await getEmployees();
        // sends array of all employees
        res.json(employees);
    }catch(err){
        next(err);
    }
});

// POST /employees 
app.post('/employees', async(req, res, next) => {
    try{
        if (!req.body || Object.keys(req.body).length === 0){
            return res.status(400).json({ error: "Request body is required"})
        }
        const { name, birthday, salary } = req.body;
        if (!name || !birthday || !salary) {
            // sends 400 if request body is not provided
            return res.status(400).json({error:"Missing required field"});
        }
        const employee = await createEmployee({ name, birthday, salary });
        // sends the newly created employee with status 201
        res.status(201).json(employee);
    }catch(err){
        next(err);
    }
});

// GET /employees/:id
app.get('/employees/:id', async (req, res, next) => {
    try {
        const idStr = req.params.id;
        // rejects non-integer strings
        if (!/^\d+$/.test(idStr)){
            // Sends 400 if provided id is not a positive integer
            return res.status(400).json({error: "Invalid id"});
        }
        // convert idStr to number
        const id = Number(idStr);
        // rejects 0 or negative numbers
        if (id <= 0) {
            return res.status(404).json({ error:"Employee not found"});
        }
        
        const employee = await getEmployee(id);

        if (!employee){
            // Sends 404 if employee does not exist
            return res.status(404).json({ error: "Employee not found"});
        }
        // Sends employee with specified ID
        return res.json(employee);
    }catch(err){
        next(err)
    }
});

// DELETE /employees/:id
app.delete('/employees/:id', async (req, res, next) => {
    try {
        const idStr = req.params.id;
        // rejects non-integer strings
        if (!/^\d+$/.test(idStr)){
            // Sends 400 if provided id is not a positive integer
            return res.status(400).json({error: "Invalid id"});
        }
        // convert idStr to number
        const id = Number(idStr);
        // rejects 0 or negative numbers
        if (id <= 0) {
            return res.status(404).json({ error:"Employee not found"});
        }
        
        const employee = await deleteEmployee(id);
        if (!employee){
            // Sends 404 if employee does not exist
            return res.status(404).json({ error: "Employee not found "});
        }
        // Deletes the specified employee and sends status 204
        res.status(204).end();
    }catch(err){
        next(err)
    }
});

// PUT /employees/:id
app.put('/employees/:id', async(req, res, next) => {
    try{
         // check for missing body
        if (!req.body) {
            return res.status(400).json({ error: "Request body is required"});
        }

        const idStr = req.params.id;
        // rejects non-integer strings
        if (!/^\d+$/.test(idStr)){
            // Sends 400 if provided id is not a positive integer
            return res.status(400).json({error: "Invalid id"});
        }

        // convert idStr to number
        const id = Number(idStr);
        
        // rejects 0 or negative numbers
        if (id <= 0) {
            return res.status(404).json({ error:"Employee not found"});
        }

        // chec for required fields in request body
        const { name, birthday, salary } = req.body;


        if (!name || !birthday || !salary) {
            // sends 400 if request body is not provided
            return res.status(400).json({error:"Missing required field"});
        }
        
        const employee = await updateEmployee({ id, name, birthday, salary });
        
        if (!employee) {
            // sends 404 if employee does not exist
            return res.status(404).json({ error: "Employee not found" });
        }
        // updates and sends the employee with status 200
        res.status(200).json(employee);
    }catch(err){
        next(err);
    }
});

app.use((err, req, res, next) => {
    // error response for unexpected server errors
    res.status(500).json({ error: err.message });
});

// Completed TODO