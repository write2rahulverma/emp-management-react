import { useDispatch } from "react-redux";
import { setSearchTerm, setDepartmentFilter } from "../features/employees/employeeSlice";

function EmployeeSearch() {
    const dispatch = useDispatch();

    return (
        <>
            <input
                type="text"
                placeholder="Search employee..."
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            />

            <select
                onChange={((e) => dispatch(setDepartmentFilter(e.target.value)))}
            >
                <option>All</option>
                <option>IT</option>
                <option>HR</option>
                <option>Finance</option>
            </select>
        </>
    );
}

export default EmployeeSearch;