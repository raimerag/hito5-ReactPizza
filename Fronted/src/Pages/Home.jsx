import CardPizzas from "../Components/CardPizzas";
import Header from "../Components/Header";
import { useEffect, useState } from "react";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);

  const urlPizzas = "http://localhost:5000/api/pizzas";

  const getPizzas = async () => {
    const resp = await fetch(urlPizzas);
    const data = await resp.json();
    setPizzas(data);
  };

  useEffect(() => {
    getPizzas();
  }, []);

  return (
    <>
      <Header />
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 mt-12 px-6">
          {pizzas.map((pizza) => (
            <CardPizzas
              key={pizza.id}
              name={pizza.name}
              desc={pizza.desc}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
