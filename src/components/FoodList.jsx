import FoodItem from "./FoodItem";
import styles from "./foodlis.module.css";
export default function FoodList({ qure, setId }) {
  return (
    <div className={styles.con}>
      {qure.map((item) => (
        <FoodItem item={item} setId={setId} key={item.id} />
      ))}
    </div>
  );
}
