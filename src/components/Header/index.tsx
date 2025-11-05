import styles from "./header.module.css";
import logoImg from "../../assets/logo.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className={styles.container}>
      <Link to="/">
        <img src={logoImg} alt="Logo do site" />
      </Link>
    </header>
  );
};

export default Header;
