import { useEffect, useState } from "react";
import { getEmployees } from "../api";
import { Link } from "react-router-dom";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    async function getAllEmployees() {
      const data = await getEmployees();
      setEmployees(data);
    }
    getAllEmployees();
  }, []);

  return (
    <div className="flex flex-wrap justify-around items-center gap-6 bg-gray-100 p-6">
      {employees.length > 0 ? (
        employees.map((emp) => {
          const { _id, name, imageUrl } = emp;
          return (
            <div
              key={_id}
              className="border border-red-400 rounded-lg p-4 bg-white shadow-md flex flex-col items-center w-48"
            >
              <img
                src={imageUrl}
                alt={name}
                className="w-24 h-24 rounded-full object-cover mb-3"
              />
              <p className="font-semibold text-gray-800">{name}</p>

              <div className="flex flex-col items-center gap-2 mt-3">
                <Link
                  to={`/employee/${_id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>
                <Link
                  to={`/edit/${_id}`}
                  className="text-green-600 hover:underline"
                >
                  Edit
                </Link>
                <Link
                  to={`/delete/${_id}`}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </Link>
              </div>
            </div>
          );
        })
      ) : (
        <h2 className="text-lg font-medium text-gray-600">
          Sorry, no employees to display
        </h2>
      )}
    </div>
  );
};

export default EmployeeList;
