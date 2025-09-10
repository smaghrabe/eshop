import CategoryFilter from "../components/CategoryFilter";
import ProductView from "../components/ProductView";

function ProductPage() {
  return (
    <div className="w-full flex justify-center bg-white py-10">
      <div className="container flex flex-wrap md:flex-nowrap items-start">
        <CategoryFilter />
        <ProductView />
      </div>
    </div>
  );
}

export default ProductPage;
