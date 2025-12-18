import { useState } from 'react'
import './App.css';
import FoodItems from './components/FoodItems';
import ErrorMessages from './components/ErrorMessages';
import Container from './components/Container';
import FoodInput from './components/foodInput';
import"bootstrap/dist/css/bootstrap.min.css";


const App = () => {
  const [textToshow, setTextToshow] = useState();
  console.log(`Food value is:${textToshow}`);

  const [foodItems,setFoodItems ] = useState([]);

  const Onkeydown=(e)=>{
    if(e.key==="Enter"){
      let newFood=e.target.value;
      let newItem = [...foodItems, newFood];
      setFoodItems(newItem);
    }

  };


  return (
    <>
      <Container>
        <h3 className="food-heading">Healthy Food</h3>
        <FoodInput handleOnkeydown={Onkeydown}> </FoodInput>
        <ErrorMessages items={foodItems}></ErrorMessages>
        <p> {textToshow}</p>
        <FoodItems items={foodItems}></FoodItems>
      </Container>

      <Container>
        <p>
          {" "}
          Above is the list of Healthy foods that are goods for your health and
          well being.
        </p>
      </Container>
    </>
  );
}

export default App;
