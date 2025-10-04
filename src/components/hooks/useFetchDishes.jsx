import { useCallback, useEffect, useState } from "react";
import { useAuthContext } from "../context/useAuthContext";

const useFetchDishes = () => {
  const [dishes, setDishes] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // HENT ALLE UDTALELSER – memoiseret med useCallback, så referencen forbliver stabil (dvs at den ikke bliver genoprettet ved hver render)
  const fetchDishes = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3042/dishes");
      const data = await response.json();
      setDishes(data.data);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching dishes", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Refetch-funktion, der blot kalder fetchReviews
  const refetch = useCallback(() => {
    fetchDishes();
  }, [fetchDishes]);

  // OPRET UDTALELSE
  const createDish = async (dishData) => {
    try {
      const response = await fetch("http://localhost:3042/dish", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(dishData),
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

  // OPDATER DISH
  const updateDish = async (formData) => {
    try {
      const response = await fetch("http://localhost:3042/dish", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      if (!response.ok) {
        throw new Error("Fejl ved opdatering af ret");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Fejl ved oprettelse:", error);
      throw error;
    }
  };

  // SLET UDTALELSE
  const deleteDish = async (params) => {
    await fetch(`http://localhost:3042/dish/${params}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    /* Filter all the reviews without the matching ID. */
    const filteredArray = dishes.filter((act) => act._id !== params);

    setDishes(filteredArray);
  };

  const fetchDishById = useCallback(async (id) => {
    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3042/dish/${id}`);
      if (!response.ok)
        throw new Error(`Fejl ved hentning (${response.status})`);

      const data = await response.json();
      const oneDish = data?.data ?? null;

      if (!oneDish) throw new Error("Manglede ret-data");
      setDishes([oneDish]);
      return oneDish;
    } catch (error) {
      setError(error.message);
      console.error("Error fetching dish", error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDishes();
  }, []);

  return {
    dishes,
    createDish,
    updateDish,
    deleteDish,
    setDishes,
    fetchDishes,
    fetchDishById,
    isLoading,
    refetch,
    error,
  };
};

export { useFetchDishes };