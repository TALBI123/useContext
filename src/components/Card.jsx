import { useContext } from "react";
import { myContext } from "../App";
export default function Card() {
  const {count,setCount} = useContext(myContext);
  // console.log(count)
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow">
      <img
        src="https://via.placeholder.com/150"
        alt="Product"
        className="w-full h-40 object-cover rounded mb-4"
      />
      <h3 className="text-lg font-bold mb-2">Product Name</h3>
      <p className="text-gray-600 mb-4">$99.99</p>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        onClick={() => setCount((count) => count + 1)}
      >
        Ajouter au panier
      </button>
    </div>
  );
}
