
import { useState } from "react";

function AddPage() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    salary: "",
  });

  const onSubmit= (e)=>{
    e.preventDefault();
    try{
      fetch("http://localhost:3000/addData",{
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      alert("Data added successfully!");
      setData({
    name: "",
    email: "",
    phoneNo: "",
    salary: "",
  })

      
    }
    catch(error){
      console.error("data fail to send ");
    }
  }

  const onChange = (e) => {
  const { name, value } = e.target;
  setData((prevData) => ({
    ...prevData,
    [name]: value
  }));
};


  return (
    <div className="addPage d-flex justify-content-center align-items-center vh-100">
      <form
        onSubmit={onSubmit}
        className="addForm p-4 rounded border shadow d-flex justify-content-center "
      >
        <h2 className="text-center mb-4">Add New Employee</h2>
        <input
          name="name"
          onChange={onChange}
          value={data.name}
          type="text"
          placeholder="Name"
          className="form-control mb-3"
        />
        <input
          name="email"
          onChange={onChange}
          value={data.email}
          type="email"
          placeholder="Email"
          className="form-control mb-3"
        />
        <input
          name="phoneNo"
          onChange={onChange}
          value={data.phoneNo}
          type="number"
          placeholder="Phone Number"
          className="form-control mb-3"
        />
        <input
          name="salary"
          onChange={onChange}
          value={data.salary}
          type="number"
          placeholder="Salary"
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-primary w-75 mx-auto">
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddPage;
