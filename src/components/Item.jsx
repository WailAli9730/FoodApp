import styles from "./item.module.css";
export default function Item({ ing }) {
  return (
    <div>
      <div className={styles.itCon}>
        <div className={styles.imCon}>
          <img
            className={styles.im}
            src={`https://spoonacular.com/cdn/ingredients_100x100/${ing.image}`}
          />
        </div>
        <div className={styles.nmCon}>
          <div className={styles.nm}>{ing.name}</div>
          <div className={styles.am}>
            {ing.amount}
            {ing.unit}
          </div>
        </div>
      </div>
    </div>
  );
}
