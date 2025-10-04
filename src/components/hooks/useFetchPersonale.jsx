import { useCallback, useEffect, useState } from "react";
import { useAuthContext } from "../context/useAuthContext";

const useFetchEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuthContext();

  // HENT ALLE UDTALELSER – memoiseret med useCallback, så referencen forbliver stabil (dvs at den ikke bliver genoprettet ved hver render)
  const fetchEmployees = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3042/employees");
      const data = await response.json();
      setEmployees(data.data);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching employees", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Refetch-funktion, der blot kalder fetchReviews
  const refetch = useCallback(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // OPRET UDTALELSE
  const createEmployee = async (employeeData) => {
    try {
      const response = await fetch("http://localhost:3042/employee", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });
      if (!response.ok) {
        throw new Error("Fejl ved oprettelse af ophold");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Fejl ved oprettelse:", error);
      throw error;
    }
  };

  // SLET UDTALELSE
  const deleteEmployee = async (params) => {
    await fetch(`http://localhost:3042/employee/${params}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    /* Filter all the reviews without the matching ID. */
    const filteredArray = employees.filter((act) => act._id !== params);

    setEmployees(filteredArray);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return {
    employees,
    createEmployee,
    deleteEmployee,
    setEmployees,
    fetchEmployees,
    isLoading,
    refetch,
    error,
  };
};

export { useFetchEmployees };