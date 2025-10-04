import styles from "../footer/footer.module.css"

const Footer = () => {
    return (
      <div className={styles.footer}>
        <div className={styles.top}>
          <img className={styles.logo} src="/img/logo.png" alt="" />
        </div>
        <div className={styles.bottom}>
          <p className={styles.info}>Email: gladskorpe@pizzaglad.dk</p>
          <p className={styles.info}>Tlf: 12345678</p>
          <p className={styles.info}>Adresse: Skorpevej 42, 1234 Pizzabyen</p>
        </div>
      </div>
    );
}

export default Footer;