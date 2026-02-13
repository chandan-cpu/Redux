import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useDispatch, useSelector }  from "react-redux";



function Products({ cart, setCart }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const state=useSelector((state)=>{
    return state;
  })

  function action(){
    return{
      type:"Update_code",
      value:"This is upadted from the component"
    }
  }

  useEffect(()=>{
     dispatch(action());
  },[])


  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      id: 3,
      name: "Headphone",
      price: 2000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    },
    {
      id: 5,
      name: "Mouse",
      price: 800,
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    },
    {
      id: 6,
      name: "Monitor",
      price: 12000,
      image: "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    navigate("/cart");
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg shadow hover:shadow-lg p-4"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded"
            />

            <h2 className="text-xl font-semibold mt-3">
              {item.name}
            </h2>

            <p className="text-gray-600">
              ₹ {item.price}
            </p>

            <button
              onClick={() => addToCart(item)}
              className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Products;