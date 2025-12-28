import React from "react";
import { FaPenToSquare, FaTrash } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { TiPlus } from "react-icons/ti";
import "./style.css";
import { useState, useEffect } from "react";

function Homepage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      await fetch("http://localhost:3000/allData")
        .then((response) => response.json())
        .then((fetchdata) => {
          console.log(fetchdata);
          setData(fetchdata);
        });
    }

    fetchData();
  }, []);

  const DeleteData = (id) => {
    if (window.confirm("Do you want to delete this data")) {
      fetch(`http://localhost:3000/deleteData/${id}`, {
        method: "Delete",
      });
      window.location.reload();
    }
  };

  return (
    <>
      <h1 className="text-center heading my-4">Employee Management</h1>

      <div className="w-100 d-flex justify-content-end pe-4">
        <Link
          className="btn btn-primary px-3 py-2 rounded-5 fw-bold"
          to={"/addForm"}
        >
          <TiPlus className="fs-5 mb-1" /> New Employee
        </Link>
      </div>

      <table className="table table-striped table-bordered text-center rounded-4 mt-3">
        <thead className="table-dark">
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone No</th>
            <th>Salary</th>
            <th className="actionBox">Action</th>
          </tr>
        </thead>

        <tbody className="fs-5">
          {data.map((info, index) => (
            <tr key={index + 1}>
              <td>{index + 1}</td>
              <td>{info.name}</td>
              <td>{info.email}</td>
              <td>{info.phoneNo}</td>
              <td>{info.salary}</td>
              <td className="d-flex justify-content-around ">
                <Link
                  className="btn btn-outline-warning d-flex align-items-center gap-2 BtnHover"
                  to={`/editForm/${info._id}`}
                >
                  <FaPenToSquare /> Edit
                </Link>
                <button
                  className="btn btn-outline-danger d-flex align-items-center gap-2 BtnHover"
                  onClick={() => DeleteData(info._id)}
                >
                  <FaTrash /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Homepage;
