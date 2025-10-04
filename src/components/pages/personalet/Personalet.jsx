import styles from "../personalet/personalet.module.css";
import { useFetchEmployees } from "../../hooks/useFetchPersonale";
import { useMemo } from "react";

const Personalet = () => {
  const { employees } = useFetchEmployees();

  const visiblePersonale = useMemo(() => {
    if (!employees) return [];
    return employees;
  }, [employees]);

  return (
    <div className={styles.personale}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetopper}>
        <div className={styles.toppercontent}>
          <p className={styles.toppertext}>DEN</p>
          <p className={styles.toppertext1}>GLADE</p>
          <p className={styles.toppertext2}>SKORPE</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}

      {/* INFO SECTION */}
      <div className={styles.infosection}>
        <h1 className={styles.header}>Personalet hos Den Glade Skorpe</h1>
        <p className={styles.text}>
          Hos Den Glade Skorpe har vi et dedikeret og venligt personale, der
          altid går den ekstra mil for at sikre, at kunderne får den bedste
          oplevelse. Teamet består af erfarne pizzabagere, der med passion
          tilbereder lækre pizzaer med friske råvarer.
        </p>
      </div>
      {/* END OF INFO SECTION */}

      {/* PERSONALE SECTION */}
      <div className={styles.personalecontainer}>
        {visiblePersonale.map((employee) => (
          <article
            key={employee.id ?? employee._id}
            className={styles.employeecard}
          >
            {employee.image && (
              <img src={employee.image} className={styles.employeeimg} />
            )}
            <p className={styles.employeename}>{employee.name}</p>
            <p className={styles.position}>{employee.position}</p>
          </article>
        ))}

        {visiblePersonale.length === 0 && (
          <p className={styles.emptyState}>Intet personale fundet.</p>
        )}
      </div>
      {/* END OF PERSONALE SECTION */}
    </div>
  );
};

export default Personalet;
