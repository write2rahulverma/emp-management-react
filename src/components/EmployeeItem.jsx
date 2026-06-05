import React from "react";

function EmployeeItem ({ employee, deleteEmployee }) {
    console.log("Rendering: ", employee.name);

    return (
        <div style={{
            border: "1px solid grey",
            padding: "10px",
            margin: "10px 0",
        }}>
            <h3>{employee.name}</h3>
            <p>Department: {employee.department}</p>
            <button onClick={() => deleteEmployee(employee.id)}>Delete</button>
        </div>
    )
}

export default React.memo(EmployeeItem);