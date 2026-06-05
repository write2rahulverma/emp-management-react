import { useState } from "react";

function EmployeeForm ({ addEmployee }) {
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("IT");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!name.trim()) return;

        addEmployee({name, department});

        setName("");
        setDepartment("IT");
    }
    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                placeholder="Employee Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <select
                value={department}
                onChange={((e) => setDepartment(e.target.value))}
            >
                <option>IT</option>
                <option>HR</option>
                <option>Finance</option>
            </select>
            <button type="submit">Add Employee</button>
        </form>
    );
};

export default EmployeeForm;