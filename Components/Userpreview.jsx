function Userpreview({ employee }) {
  return (
    <div className="id">
      <h1>ID-CARD</h1>
      <center>
        {employee.photo && (
          <img
            src={employee.photo}
            alt="Employee"
            width="100"
            style={{ borderRadius: "10px" }}
          />
        )}
      </center>
      <div className="Id">
        <h3>Company Name: {employee.companyName}</h3>
      </div>
      <h4>Employee Name: {employee.employeename}</h4>
      <h4>Position: {employee.position}</h4>
      <h4>Employee Email: {employee.email}</h4>
      <h4>Phone.no: {employee.mobileNo}</h4>
      <h4>Address: {employee.employeeAddress}</h4>
      <h4>Date-of-birth: {employee.dateofbirth}</h4>
    </div>
  );
}

export default Userpreview;
