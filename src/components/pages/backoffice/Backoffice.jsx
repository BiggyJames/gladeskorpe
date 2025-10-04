import styles from "../backoffice/backoffice.module.css";
import DishForm from "./parts/Dishform";

const Backoffice = () => {
  return (
    <div className={styles.backoffice}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetopper}>
        <div className={styles.toppercontent}>
          <p className={styles.toppertext}>DEN</p>
          <p className={styles.toppertext1}>GLADE</p>
          <p className={styles.toppertext2}>SKORPE</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}
      <DishForm />
    </div>
  );
};

export default Backoffice;
