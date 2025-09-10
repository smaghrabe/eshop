import { useNavigate, useParams } from "react-router-dom";
// import img from "../../public/pic/1.png";
import { useEffect, useState } from "react";
import axios from "axios";
import { domain } from "../store";

function ProductDetails() {
  const [product, setProduct] = useState({});
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    let endPoint = `/api/products/${params.productId}?populate=*`;
    let url = domain + endPoint;

    axios
      .get(url)
      .then((res) => {
        setProduct(res.data.data);
        let color = res.data.data.allColors;
        color?.split("\n");
        console.log(res.data.data);
      })
      .catch((err) => {
        console.error(err);
        navigate("/404");
      });
  }, [navigate, params.productId]);

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <table className="container table h-full w-[600px]">
        <thead>
          <tr className="bg-gray-200 text-black flex items-center justify-between">
            <th>product image</th>
            <th>product name</th>
            <th>product Price</th>
            <th>Avilable Colors</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-gray-100 text-black flex items-center justify-between">
            <td>
              <img
                src={domain + product?.img?.url}
                alt="Product"
                className="w-24 h-24 object-cover rounded-full"
              />
            </td>
            <td>{product.name}</td>
            <td>{product.price}$</td>
            <td>
              <ul>
                <li>
                  {product.allColors
                    ? product.allColors
                        .split("\n")
                        .map((color, i) => (
                          <span
                            key={i}
                            className="inline-block mr-2 w-[24px] h-[24px] bg-gray-300 rounded-full"
                            style={{ backgroundColor: color.trim() }}
                            title={color.trim()}
                          ></span>
                        ))
                    : "No colors available"}
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ProductDetails;
