import Header from "./components/Header";
import Search from "./components/Search";
import FoodList from "./components/FoodList";
import { useEffect, useState } from "react";
import Container from "./components/Container";
import InnerContainer from "./components/InnerContainer";
import FoodDetails from "./components/FoodDetails";
import "./components/app.css";
function App() {
  const [qure, setqure] = useState([]);
  const [id, setId] = useState("656329");

  return (
    <div className="App">
      <Header />
      <hr></hr>
      <Search qure={qure} setqure={setqure} />
      <Container>
        <InnerContainer>
          <FoodList qure={qure} setId={setId} />
        </InnerContainer>
        <InnerContainer>
          <FoodDetails id={id} />
        </InnerContainer>
      </Container>
    </div>
  );
}

export default App;
