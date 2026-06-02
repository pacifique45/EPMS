import React from 'react';
import { formatDate } from '../../../utils/helpers';

function EmployeeList({ employees, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Emp No</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Full Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Position</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Department</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Gender</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Hired Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {employees.map((employee) => (
            <tr key={employee.employeeNumber} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {employee.employeeNumber}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {employee.FirstName} {employee.LastName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {employee.Position}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                  {employee.DepartmentName || 'N/A'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {employee.Gender}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {formatDate(employee.hiredDate)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                <button
                  onClick={() => onEdit && onEdit(employee)}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete && onDelete(employee.employeeNumber)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;