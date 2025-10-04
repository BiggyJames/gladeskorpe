import styles from "./kurv.module.css";
import { getKurv } from "../../hooks/Kurv";
import { useState, useEffect } from "react";

const Kurv = () => {
  const [kurv, setKurv] = useState([]);

  useEffect(() => {
    setKurv(getKurv());
  }, []);

  const handleRemove = (id) => {
    removeKurv(id);
    setKurv(getKurv());
  };

  return (
    <div className={styles.kurv}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetopper}>
        <div className={styles.toppercontent}>
          <p className={styles.toppertext}>DEN</p>
          <p className={styles.toppertext1}>GLADE</p>
          <p className={styles.toppertext2}>SKORPE</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}
      <div className={styles.dishcontainer}>
        {kurv.map((d) => (
          <div className={styles.dishcard} key={d.id}>
            <button
              className={styles.removebtn}
              onClick={() => handleRemove(d.id)}
            >
              Fjern
            </button>
            <img src={d.thumbnail} alt={d.title} width="50" /> {d.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kurv;
