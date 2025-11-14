import { useState } from "react";
import styles from "./search.module.css";
import { useEffect } from "react";
const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "239f093dbeb84b56be19e2e183971079";
export default function Search({ qure, setqure }) {
  const [qu, setqu] = useState("pizza");

  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?query=${qu}&apiKey=${API_KEY}`);

      const data = await res.json();
      setqure(data.results);
    }
    fetchFood();
  }, [qu]);
  return (
    <div className={styles.con}>
      <div>
        search :
        <input
          className={styles.inp}
          type="text"
          value={qu}
          onChange={(e) => setqu(e.target.value)}
        />
      </div>
    </div>
  );
}
