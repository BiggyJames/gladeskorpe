import styles from "../details/details.module.css";
import { useFetchDishes } from "../../hooks/useFetchDishes";
import { useParams } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { getKurv, addKurv} from "../../hooks/Kurv";

const DishDetail = () => {
  const { id } = useParams();
  const { dishes } = useFetchDishes();
  const [size, setSize] = useState("normal");
  const [inKurv, setInKurv] = useState(false);

  const dish = useMemo(() => {
    if (!dishes) return null;
    const list = Array.isArray(dishes) ? dishes : [dishes];
    return list.find((d) => String(d._id ?? d.id) === String(id)) || null;
  }, [dishes, id]);

  useEffect(() => {
    if (!dish) {
      setInKurv(false);
      return;
    }
    setInKurv(getKurv().some((d) => d.id === dish._id));
  }, [dish]);

  if (!dish) {
    return <div className={styles.details}>Retten blev ikke fundet.</div>;
  }

  const handleAddToKurv = () => {
    if (!inKurv) {
      addKurv({ id: dish._id, title: dish.title, image: dish.image });
      setInKurv(true);
    }
  };

  return (
    <div className={styles.details}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetopper}>
        <div className={styles.toppercontent}>
          <p className={styles.toppertext}>DEN</p>
          <p className={styles.toppertext1}>GLADE</p>
          <p className={styles.toppertext2}>SKORPE</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}

      {/* DISH IMAGE*/}
      <div className={styles.imgcontainer}>
        {dish.image && <img src={dish.image} className={styles.image} />}
      </div>
      {/* END OF DISH IMAGE */}

      {/* DISH INFO */}
      <div className={styles.info}>
        <h1 className={styles.title}>{dish.title}</h1>
        {dish.ingredients && dish.ingredients.length > 0 && (
          <div className={styles.ingredients}>
            {dish.ingredients.map((ing, idx) => (
              <p className={styles.text} key={idx}>
                {ing}
              </p>
            ))}
          </div>
        )}
      </div>
      {/* END OF DISH INFO */}

      {/* DISH PRICE */}
      <div className={styles.pricesection}>
        <h1 className={styles.pheader}>Vælg størrelse</h1>
        <select
          className={styles.size}
          name="Size"
          id="size"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        >
          <option value="normal">Almindelig</option>
          <option value="family">Familie</option>
        </select>

        <div className={styles.price}>
          <h1 className={styles.header}>Pris</h1>
          <p className={styles.pris}>{dish.price[size]},-</p>
        </div>

        <button onClick={handleAddToKurv} className={styles.btn}>Tilføj {dish.title} til kurven</button>
      </div>
      {/* END OF DISH PRICE */}
    </div>
  );
};

export default DishDetail;
