import styles from "../kontakt/kontakt.module.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

const Kontakt = () => {
  const [submitted, setSubmitted] = useState(false);
  const [navn, setNavn] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  const CloseMsg = (e) => {
    e.preventDefault();
    setSubmitted(false);
  };

  return (
    <div className={styles.kontakt}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetopper}>
        <div className={styles.toppercontent}>
          <p className={styles.toppertext}>DEN</p>
          <p className={styles.toppertext1}>GLADE</p>
          <p className={styles.toppertext2}>SKORPE</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}

      {/* INFO */}
      <div className={styles.info}>
        <h1 className={styles.header}>
          Har du spørgsmål eller ønsker du at bestille din favoritpizza?
        </h1>
        <p className={styles.text}>
          Udfyld formularen herunder, så vender vi hurtigt tilbage til dig. Vi
          glæder os til at høre fra dig!
        </p>
      </div>
      {/* END OF INFO */}

      {/* FORMULAR */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputsection}>
          <label className={styles.label} htmlFor="navn">
            Navn
          </label>
          <input
            onChange={(e) => setNavn(e.target.value)}
            className={styles.input}
            type="text"
            id="navn"
          />
        </div>
        <div className={styles.inputsection}>
          <label className={styles.label} htmlFor="navn">
            Emne
          </label>
          <input className={styles.input} type="text" id="navn" />
        </div>
        <div className={styles.inputsection}>
          <label className={styles.label} htmlFor="navn">
            Beskrivelse
          </label>
          <textarea
            className={styles.textarea}
            name="besked"
            id="besked"
          ></textarea>
        </div>
        <button type="submit" className={styles.submitbtn}>
          Send
        </button>
      </form>
      {/* END OF FORMULAR */}

      {submitted && (
        <div className={styles.submitmsg}>
          <FontAwesomeIcon
            onClick={CloseMsg}
            className={styles.icon}
            icon={faXmark}
          />
          <div className={styles.success}>
            <p className={styles.stext}>Tak for din besked {navn}!</p>
            <p className={styles.stext}>Vi vender tilbage hurtigst muligt.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Kontakt;
