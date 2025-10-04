import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "../parts/dishform.module.css";
import { useFetchDishes } from "../../../hooks/useFetchDishes";

const DishForm = ({ isEditMode }) => {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();
  const { createDish, isLoading, fetchDishById, updateDish, refetch } =
    useFetchDishes();

  useEffect(() => {
    if (!(isEditMode && id)) return;
    (async () => {
      try {
        const response = await fetchDishById(id);
        if (response) {
          setTitle(response.title ?? "");
          setIngredients(response.ingredients ?? "");
          setPrice(String(response.price ?? ""));
          setCategory(response.category ?? "");
          setImage(response.image ?? null);
        }
      } catch (error) {
        console.error("Error fetching dish:", error);
      }
    })();
  }, [isEditMode, id, fetchDishById]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    const objUrl = URL.createObjectURL(file);
    setImage(objUrl);
  };

  const handleSubmitDish = async (event) => {
    event.preventDefault();
    try {
      let response;

      if (isEditMode && id) {
        const fd = new FormData();
        fd.append("id", id);
        fd.append("title", title.trim());
        fd.append("price", String(Number(price)));
        fd.append("ingredients", ingredients.trim());
        fd.append("category", category.trim());
        if (selectedFile) fd.append("file", selectedFile);
        response = await updateDish(fd);
      } else {
        const dto = {
          title: title.trim(),
          ingredients: ingredients.trim(),
          category: category.trim(),
          price: price.trim(),
        };
        response = await createDish(dto);
      }

      if (response) {
        await refetch?.();
        navigate("/backoffice");
      }
    } catch (error) {
      console.error("Fejl ved håndtering af dish:", error);
      alert(error.message || "Noget gik galt");
    }
  };

  return (
    <form onSubmit={handleSubmitDish} className={styles.form}>
      <h2>{isEditMode ? "Opdater dish" : "Tilføj dish"}</h2>

      <div>
        <label htmlFor="title">Titel:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="price">Pris:</label>
        <input
          id="price"
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="ingredients">Ingredients:</label>
        <input
          id="ingredients"
          type="text"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="category">Category:</label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="image">Vælg billede (valgfrit):</label>
        {image && (
          <img className={styles.previewImage} src={image} alt="preview" />
        )}
        <input id="image" type="file" onChange={handleImageChange} />
      </div>

      <button className={styles.submitbtn} type="submit" disabled={isLoading}>
        {isEditMode ? "Opdater dish" : "Tilføj dish"}
      </button>
    </form>
  );
};

export default DishForm;