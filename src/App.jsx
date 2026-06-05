import { useState, useEffect, useMemo } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // useEffect
  useEffect(() => {
    console.log("Employee list updated");
  }, [employees]);

  // useMemo
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const searchMatch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      const departmentMatch = departmentFilter === "All" || emp.department === departmentFilter;

      return searchMatch && departmentMatch;
    });
  }, [employees, searchTerm, departmentFilter])

  const addEmployee = (employee) => {
    setEmployees((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...employee,
      },
    ]);
  };

  const deleteEmployee = (id) => {
    setEmployees((prev) =>
      prev.filter((emp) => emp.id !== id)
    );
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <EmployeeForm addEmployee={addEmployee} />

      <input
        type="text"
        placeholder="Search employee..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={departmentFilter}
        onChange={((e) => setDepartmentFilter(e.target.value))}
      >
        <option>All</option>
        <option>IT</option>
        <option>HR</option>
        <option>Finance</option>
      </select>

      <EmployeeList employees={filteredEmployees} deleteEmployee={deleteEmployee} />
    </div>
  )
}

export default App
