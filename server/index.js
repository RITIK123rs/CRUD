
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/crudDataBase")
.then(()=> console.log("Mongodb Connected Sucessfully"))
.catch(()=> console.error("failed to connect "));

const employeeSchema = new mongoose.Schema({
    name: String,
    email: String,
    phoneNo: Number,
    salary: Number
});

const Employee= mongoose.model("employee", employeeSchema);



app.get("/allData",async (req,res)=>{
    const data=await Employee.find();
    if(!data) console.log(" all data do not send")
    // res.send(data);
    res.json(data);
    console.log("all data send Successfully");
    res.end();

});

app.get("/findData/:id",async (req,res)=>{
    const data=await Employee.findById(req.params.id);
    if(!data) console.log(" all data do not send")
    res.json(data);
    console.log("all data send Successfully");
});

app.put("/UpdateData/:id",async (req,res)=>{
    await Employee.findByIdAndUpdate(req.params.id, req.body,{ new: true });
    
});

app.delete("/deleteData/:id",async (req,res)=>{
    await Employee.findByIdAndDelete(req.params.id);
    console.log("Data deleted Successfully");
});

app.post("/addData",async (req,res)=>{
    const newEmployee = new Employee(req.body);

newEmployee.save()
  .then(() => console.log("Employee saved successfully"))
  .catch(err => console.error("Error saving employee:", err));
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
