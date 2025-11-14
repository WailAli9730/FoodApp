import styles from "./fooditem.module.css";
export default function FoodItem({ item, setId }) {
  return (
    <div className={styles.con}>
      <img src={item.image} className={styles.im} />
      <div className={styles.itemcontent}>
        <p className={styles.itemname}>{item.title}</p>
      </div>
      <div className={styles.butcon}>
        <button className={styles.but} onClick={() => setId(item.id)}>
          View Recipe
        </button>
      </div>
    </div>
  );
}
