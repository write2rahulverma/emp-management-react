import { useSelector } from "react-redux";
import { useMemo } from "react";

export const useEmployees = () => {

    const employees = useSelector(
        state => state.employee.employees
    )
    const searchTerm = useSelector(
        state => state.employee.searchTerm
    )
    const departmentFilter = useSelector(
        state => state.employee.departmentFilter
    )

    const filteredEmployees = useMemo(() => {
        return employees.filter((emp) => {
            const searchMatch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
            const departmentMatch = departmentFilter === "All" || emp.department === departmentFilter;

            return searchMatch && departmentMatch;
        });
    }, [employees, searchTerm, departmentFilter])

    return {
        employees,
        filteredEmployees,
        searchTerm,
        departmentFilter
    }
}