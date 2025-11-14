import styles from "./header.module.css";
export default function Header() {
  return (
    <div className={styles.con}>
      <span style={{ marginLeft: "20px", marginTop: "20px", fontSize: "30px" }}>
        FoodApp
      </span>
    </div>
  );
}
