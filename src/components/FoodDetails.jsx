import { useEffect, useState } from "react";
import styles from "./fooddetails.module.css";
import { nanoid } from "nanoid";
import ItemList from "./ItemList.jsx";
export default function FoodDetails({ id }) {
  const [food, setFood] = useState({});
  const [loading, setIsLoading] = useState(true);
  const URL = `https://api.spoonacular.com/recipes/${id}/information`;
  const API_KEY = "239f093dbeb84b56be19e2e183971079";
  useEffect(() => {
    async function fetchFoodDetails() {
      const res = await fetch(`${URL}?apiKey=${API_KEY}`);

      const data = await res.json();

      setFood(data);
      setIsLoading(false);
    }
    fetchFoodDetails();
  }, [id]);
  return (
    <div>
      <div className={styles.reCard}>
        <h1 className={styles.reNa}> {food.title}</h1>
        <img src={food.image} className={styles.reImg} />
        <div className={styles.reDe}>
          <span>
            <strong>time to prepare :{food.readyInMinutes} Minutes</strong>
          </span>
          <span>
            <strong>Serves:{food.servings}</strong>
          </span>
          <span>
            <strong>{food.vegetarian ? "Vegetarien" : "Non-Vegetarien"}</strong>
          </span>
          <span>
            <strong>{food.vegan ? "Vegan" : ""}</strong>
          </span>
        </div>
        <div>
          <span>
            <strong>$ {food.pricePerServing / 100} Per Serving</strong>
          </span>
        </div>

        <h2>Ingredients</h2>
        <ItemList food={food} loading={loading} />

        <h2>Instructions</h2>
        <div className={styles.reIns}>
          <ol>
            {loading ? (
              <p>Loading</p>
            ) : (
              food.analyzedInstructions[0].steps.map((step) => (
                <li key={nanoid()}>{step.step}</li>
              ))
            )}
          </ol>
        </div>
      </div>
    </div>
  );
}
