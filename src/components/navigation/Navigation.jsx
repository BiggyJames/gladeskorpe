import styles from "../navigation/navigation.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { NavLink } from "react-router-dom"

const Navigation = () => {
  const [isActive, setIsActive] = useState(false);

  const ToggleMenu = () => {
    setIsActive((prev) => !prev);
  };

  return (
    <div className={styles.navigation}>
      <div className={styles.left}>
        <img className={styles.logo} src="/img/logo.png" alt="" />
      </div>
      <div className={styles.right}>
        <NavLink to="/kurv">
          <img className={styles.kurvicon} src="/img/basket_icon.png" alt="" />
          <p className={styles.amount}></p>
        </NavLink>
        <FontAwesomeIcon
          onClick={ToggleMenu}
          className={styles.icon}
          icon={faBars}
        />
      </div>

      <div className={`${styles.mobilemenu} ${isActive ? styles.active : ""}`}>
        <FontAwesomeIcon
          onClick={ToggleMenu}
          className={styles.mobileicon}
          icon={faXmark}
        />
        <NavLink onClick={ToggleMenu} to="/" className={styles.navlink}>
          <p className={styles.link}>Forside</p>
        </NavLink>
        <NavLink
          onClick={ToggleMenu}
          to="/personalet"
          className={styles.navlink}
        >
          <p className={styles.link}>Personalet</p>
        </NavLink>
        <NavLink onClick={ToggleMenu} to="/kontakt" className={styles.navlink}>
          <p className={styles.link}>Kontakt</p>
        </NavLink>
        <NavLink onClick={ToggleMenu} to="/kurv" className={styles.navlink}>
          <p className={styles.link}>Kurv</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Navigation;
