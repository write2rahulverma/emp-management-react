import { useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeSearch from './components/EmployeeSearch';
import EmployeeList from './components/EmployeeList';

function App() {
  return (
    <div className="container">
      <h1>Employee Management System</h1>
      <EmployeeForm />
      <EmployeeSearch />
      <EmployeeList />
    </div>
  )
}

export default App
