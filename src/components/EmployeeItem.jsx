import React from "react";
import { useDispatch } from "react-redux";
import { deleteEmployee } from "../features/employees/employeeSlice";

function EmployeeItem ({ employee }) {
    console.log("Rendering: ", employee.name);

    const dispatch = useDispatch();

    return (
        <div style={{
            border: "1px solid grey",
            padding: "10px",
            margin: "10px 0",
        }}>
            <h3>{employee.name}</h3>
            <p>Department: {employee.department}</p>
            <button onClick={() => dispatch(deleteEmployee(employee.id))}>Delete</button>
        </div>
    )
}

export default React.memo(EmployeeItem);