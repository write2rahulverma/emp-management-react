import EmployeeItem from "./EmployeeItem"
import { useEmployees } from "../features/employees/useEmployees";

function EmployeeList() {

    const {
        filteredEmployees
    } = useEmployees();

    return (
        <div>
            <h2>Employee List</h2>
            {filteredEmployees.length === 0 ? (
                <h4>No Employees Found!!!</h4>
            ) : (
                filteredEmployees.map((emp) => (
                    <EmployeeItem
                        key={emp.id}
                        employee={emp}
                    />
                ))
            )}
        </div>
    );
}

export default EmployeeList;