import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { activeCategory, domain, searchStore } from "../store";

function ProductView() {
  const { value: selectedCategory } = activeCategory();
  const [products, setProducts] = useState([]);
  const [view, setView] = useState([]);
  const { searchQuery } = searchStore();

  useEffect(() => {
    let endPoint = "/api/products?populate=*";
    let url = domain + endPoint;
    axios
      .get(url)
      .then((res) => {
        setProducts(res.data.data);
        setView(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      let endPoint = `/api/categories/${selectedCategory.documentId}`;
      let url = domain + endPoint;
      axios
        .get(url, {
          params: {
            populate: {
              products: {
                populate: "*",
              },
            },
          },
        })
        .then((res) => {
          let filteredProducts = res.data.data.products;
          console.log(res.data.data.products);
          if (searchQuery) {
            filteredProducts.filter((product) =>
              product?.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
          }
          // setProducts(res.data.data.products);
          setView(res.data.data.products);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      let filteredProducts = products;
      if (searchQuery) {
        filteredProducts = products?.filter((product) =>
          product?.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      setView(filteredProducts);
    }
  }, [selectedCategory, products, searchQuery]);

  return (
    <div className="px-5 grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {view.length > 0 &&
        view.map((el) => <ProductCard key={el.id} product={el} />)}
    </div>
  );
}

export default ProductView;
