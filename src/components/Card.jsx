import { useDispatch } from "react-redux";
import { addItme } from "../Redux/Slice/CartSlice";

function Card({ product }) {
    const dispatch = useDispatch()
  return (
    <div className="w-64 rounded-xl border border-gray-200 p-4 shadow-md hover:shadow-lg transition">
      
      <img
        src={product.image}
        alt={product.title}
        className="h-44 w-full object-contain mb-3"
      />

      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
        {product.title}
      </h3>

      <p className="text-lg font-bold text-gray-900 mb-3">
        ₹ {product.price}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => dispatch(addItme(product)) }
          className="flex-1 rounded-lg bg-blue-500 px-3 py-2 text-sm font-medium text-white hover:bg-blue-600 transition"
        >
          Add to Cart
        </button>

        {/* <button
          
          className="flex-1 rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-600 transition"
        >
          Wishlist
        </button> */}
      </div>
    </div>
  );
}

export default Card;
