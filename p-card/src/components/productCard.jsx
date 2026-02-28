import { useDispatch, useSelector } from "react-redux";
import { changeColor } from "../feature/productSlice";
import { product } from "../data/productData";

const bgMap = {
  black: "linear-gradient(135deg,#0f172a,#020617)",
  blue: "linear-gradient(135deg,#2563eb,#1e40af)",
  pink: "linear-gradient(135deg,#f7a1b2,#ff9a9e)",
};

const ProductCard = () => {
  const dispatch = useDispatch();
  const selectedColor = useSelector(
    (state) => state.product.selectedColor
  );

  return (
    <div className="page" style={{ background: bgMap[selectedColor] }}>
      <div className="card glass">

        {/* LEFT */}
        <div className="card-left">
          <h1 className="campany">{product.company}</h1>
          <h2 className="title">{product.name}</h2>
          <p className="price">₹{product.price}</p>

          <div className="colors">
            {product.colors.map((color) => (
              <button
                key={color}
                style={{ background: color }}
                onClick={() => dispatch(changeColor(color))}
              />
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="card-right">
          <img
            src={product.Images[selectedColor]}
            alt={product.name}
            className="product-img"
          />
        </div>

      </div>
    </div>
  );
};

export default ProductCard;