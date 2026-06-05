import EmployeeItem from "./EmployeeItem"

function EmployeeList({ employees, deleteEmployee }) {
    return (
        <div>
            <h2>Employee List</h2>
            {employees.length === 0 ? (
                <h4>No Employees Found!!!</h4>
            ) : (
                employees.map((emp) => (
                    <EmployeeItem
                        key={emp.id}
                        employee={emp}
                        deleteEmployee={deleteEmployee}
                    />
                ))
            )}
        </div>
    );
}

export default EmployeeList;