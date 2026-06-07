/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom"; 
import { render, screen } from "@testing-library/react";
import EmployeeList from "../../components/EmployeeList";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "../../features/employees/employeeSlice";

test("renders employee name", () => {
    const store = configureStore({
        reducer: { employee: employeeReducer },
        preloadedState: {
            employee: {
                employees: [{id: 1, name: "Rahul"}],
                searchTerm: "",
                departmentFilter: "All"
            }
        }
    });

    render(
        <Provider store={store}>
            <EmployeeList />
        </Provider>
    );

    expect(screen.getByText("Rahul")).toBeInTheDocument();
});
