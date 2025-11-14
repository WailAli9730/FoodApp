import Item from "./Item.jsx";
export default function ItemList({ food, loading }) {
  return (
    <div>
      {loading ? (
        <p>loading...</p>
      ) : (
        food.extendedIngredients.map((ing) => <Item ing={ing} key={ing.id} />)
      )}
    </div>
  );
}
