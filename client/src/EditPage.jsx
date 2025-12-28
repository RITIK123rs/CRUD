import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditPage() {
 
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const { id } = useParams();
  useEffect(()=>{
      fetch(`http://localhost:3000/findData/${id}`,)
      .then(response => response.json())
      .then(fetchdata => {
        console.log(fetchdata);
        setData(fetchdata)
      })
    },[]);

  const onSubmit= (e)=>{
    e.preventDefault();
    try{
      fetch(`http://localhost:3000/updateData/${id}`,{
        method: "Put",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      alert("Data edit successfully!");
      navigate("/");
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
    <div className='editPage d-flex justify-content-center align-items-center vh-100'>
      <form onSubmit={onSubmit} className='editForm p-4 rounded d-flex flex-column justify-content-center border shadow'>
        <h2 className='text-center mb-4 mt-4'>Edit Employee Data</h2>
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
        <button type='submit' className='btn btn-primary mt-3 w-75 m-auto'>Update</button>
      </form>
    </div>
  );
}

export default EditPage;
