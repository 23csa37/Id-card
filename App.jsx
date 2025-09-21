import { useEffect, useState } from "react";
import Userpreview from "./Components/Userpreview";
import "./App.css";

function App() {
  const [employee, setEmployee] = useState({
    companyName: "",
    employeename: "",
    email: "",
    position: "",
    mobileNo: "",
    employeeAddress: "",
    dateofbirth: "",
    photo: "",
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file" && files[0]) {
      const photoURL = URL.createObjectURL(files[0]);
      setEmployee((prev) => ({ ...prev, [name]: photoURL }));
    } else {
      setEmployee((prev) => ({ ...prev, [name]: value }));
    }
  };

  useEffect(() => {
    console.log(employee);
  }, [employee]);

  return (
    <div className="container">
      {/* Employee Form */}
      <div className="employee">
        <h1>Employee-Id</h1>
        <table>
          <tbody>
            <tr>
              <td><h3>Company-Name:</h3></td>
              <td><input type="text" name="companyName" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Name:</h3></td>
              <td><input type="text" name="employeename" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Email:</h3></td>
              <td><input type="email" name="email" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Position:</h3></td>
              <td><input type="text" name="position" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Phone-No:</h3></td>
              <td><input type="number" name="mobileNo" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Address:</h3></td>
              <td><input type="text" name="employeeAddress" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Date-of-birth:</h3></td>
              <td><input type="date" name="dateofbirth" onChange={handleChange} /></td>
            </tr>
            <tr>
              <td><h3>Photo:</h3></td>
              <td><input type="file" name="photo" accept="image/*" onChange={handleChange} /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Preview comes below the form */}
      <div className="preview">
        <Userpreview employee={employee} />
      </div>
    </div>
  );
}

export default App;
