import styles from "../home/home.module.css";
import { useState, useMemo } from "react";
import { useFetchDishes } from "../../hooks/useFetchDishes";
import { NavLink } from "react-router-dom";

const Home = () => {
  const { dishes } = useFetchDishes();
  const [selectedCategory, setSelectedCategory] = useState("Alle");

  // FUNKTION TIL AT OPRETTE KATEGORIER
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set((dishes ?? []).map((d) => d.category))
    ).filter(Boolean);
    return [...unique]; // ✅ IKKE [unique]
  }, [dishes]);

  // FUNKTION TIL AT SORTERE DISHES
  const visibleDishes = useMemo(() => {
    if (!dishes) return [];
    if (selectedCategory === "Alle") return dishes;
    return dishes.filter((d) => d.category === selectedCategory);
  }, [dishes, selectedCategory]);

  // FUNKTION TIL AT FINDE BILLEDET PÅ DEN FØRSTE RET I DEN BESTEMTE KATEGORI
  const getCategoryImage = (cat) => {
    if (cat === "Alle") return null;
    const first = dishes?.find((d) => d.category === cat);
    return first?.image || null;
  };

  return (
    <div className={styles.home}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetopper}>
        <div className={styles.toppercontent}>
          <p className={styles.toppertext}>DEN</p>
          <p className={styles.toppertext1}>GLADE</p>
          <p className={styles.toppertext2}>SKORPE</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}

      {/* WELCOME SECTION */}
      <div className={styles.welcomesection}>
        <h1 className={styles.wheader}>Velkommen til Den Glade Skorpe!</h1>
        <p className={styles.wtext}>
          Hos os handler det om den perfekte pizza med den sprødeste skorpe. Vi
          bruger kun de bedste råvarer til både klassiske favoritter og
          spændende specialiteter som "Parma Drama" og "Rabbit Royale". Uanset
          om du er til en lille, personlig pizza eller en stor familiedeling, så
          finder du det hos os. Kom forbi og nyd en pizza lavet med kærlighed,
          eller bestil den, hent den og nyd den derhjemme!
        </p>
      </div>
      {/* END OF WELCOME SECTION */}

      {/* CATEGORY SECTION */}
      <div className={styles.categorybar}>
        {categories.map((cat) => {
          const image = getCategoryImage(cat);
          return (
            <button
              key={cat}
              className={`${styles.categorybtn} ${
                selectedCategory === cat ? styles.active : ""
              }`}
              onClick={() => {
                setSelectedCategory(cat);
              }}
              aria-pressed={selectedCategory === cat}
              type="button"
            >
              {image && (
                <img src={image} alt={cat} className={styles.categoryimage} />
              )}
              <p
                className={`${styles.categoryname} ${
                  selectedCategory === cat ? styles.active : ""
                }`}
              >
                {cat}
              </p>
            </button>
          );
        })}
      </div>

      {/* DISH GRID – viser kun retter i valgt kategori */}
      <p className={styles.categoryheader}>Alle vores {selectedCategory}</p>
      <div className={styles.dishcontainer}>
        {visibleDishes.map((dish) => (
          <a href={`/dish/${dish._id}`}>
            <article key={dish.id ?? dish._id} className={styles.dishcard}>
              {dish.image && (
                <img src={dish.image} className={styles.dishimg} />
              )}
              <p className={styles.dishname}>{dish.title}</p>
            </article>
          </a>
        ))}

        {visibleDishes.length === 0 && (
          <p className={styles.emptyState}>Ingen retter i denne kategori.</p>
        )}
      </div>
      {/* END OF CATEGORY SECTION */}
    </div>
  );
};

export default Home;
