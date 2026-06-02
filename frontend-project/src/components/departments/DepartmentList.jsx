import React from 'react';
import { formatCurrency } from '../../../utils/helpers';

function DepartmentList({ departments }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Code</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Department Name</th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">Base Salary</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {departments.map((dept) => (
            <tr key={dept.DepartmentCode} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                {dept.DepartmentCode}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {dept.DepartmentName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-green-600">
                {formatCurrency(dept.GrossSalary)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DepartmentList;