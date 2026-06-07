import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    employees : [],
    searchTerm : "",
    departmentFilter: "All"
};

const employeeSlice = createSlice({
    name: "employees",
    initialState,

    reducers: {
        addEmployee: (state, action) => {
            state.employees.push({
                id: Date.now(),
                ...action.payload
            });
        },
        deleteEmployee: (state, action) => {
            state.employees = state.employees.filter(emp => emp.id !== action.payload);
        },
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setDepartmentFilter: (state, action) => {
            state.departmentFilter = action.payload;
        }
    }
});

export const { addEmployee, deleteEmployee, setSearchTerm, setDepartmentFilter } = employeeSlice.actions;

export default employeeSlice.reducer;