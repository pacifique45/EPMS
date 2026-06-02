import React from 'react';
import { formatCurrency } from '../../../utils/helpers';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

function SalaryList({ salaries, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Employee</th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">Gross Salary</th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">Deduction</th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">Net Salary</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Month</th>
            <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {salaries.map((salary) => (
            <tr key={salary.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {salary.FirstName} {salary.LastName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-600">
                {formatCurrency(salary.GrossSalary)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-600">
                -{formatCurrency(salary.TotalDeduction)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-green-600">
                {formatCurrency(salary.NetSalary)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {salary.month}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-center space-x-3">
                <button
                  onClick={() => onEdit && onEdit(salary)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <FiEdit2 className="w-5 h-5 inline" />
                </button>
                <button
                  onClick={() => onDelete && onDelete(salary.id)}
                  className="text-red-600 hover:text-red-800 ml-3"
                >
                  <FiTrash2 className="w-5 h-5 inline" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalaryList;