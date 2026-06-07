import reducer, { addEmployee, deleteEmployee, setSearchTerm, setDepartmentFilter } from "../../features/employees/employeeSlice";

describe("employeeSlice", () => {
    let initialState;

    beforeEach(() => {
        initialState = {
            employees: [],
            searchTerm: "",
            departmentFilter: "All"
        }
    })

    test("should add employee", () => {
        const newState = reducer(
            initialState,
            addEmployee({
                name: "Rahul",
                department: "IT"
            })
        );

        expect(newState.employees.length).toBe(1);
        expect(newState.employees[0].name).toBe("Rahul");
    });
    
    test("should delete employee", () => {
        initialState.employees [{
            id: 123,
            name: "Rahul",
            department: "IT"
        }]
        const newState = reducer(
            initialState,
            deleteEmployee(123)
        );

        expect(newState.employees.length).toBe(0);
    })

    test("should update search term", () => {
        const newState = reducer(
            initialState,
            setSearchTerm("Rahul")
        );

        expect(newState.searchTerm).toBe("Rahul");
    })

    test("should update department filter", () => {
        const newState = reducer(
            initialState,
            setDepartmentFilter("IT")
        );

        expect(newState.departmentFilter).toBe("IT");
    })
})