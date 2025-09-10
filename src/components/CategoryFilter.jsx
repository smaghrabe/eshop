import axios from "axios";
import { useEffect, useState } from "react";
import { activeCategory, domain } from "../store";

function CategoryFilter() {
  const [filters, setFilters] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { selectCategory } = activeCategory();

  useEffect(() => {
    axios
      .get(domain + "/api/categories")
      .then((res) => {
        setFilters(res?.data?.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleReset = () => {
    setSelectedCategory(null);
    selectCategory(null);
  };

  return (
    <div>
      <div className="collapse collapse-arrow bg-white grid w-[256px]">
        <input type="checkbox" name="my-accordion-2" />
        <div className="collapse-title font-semibold border-b">Categories</div>
        <div className="collapse-content text-sm flex flex-col gap-3 py-3">
          <input
            type="search"
            className="bg-[#F5F5F5] input"
            placeholder="Search Items"
          />
          {filters.map((el, index) => (
            <div className="w-full flex gap-3" key={index}>
              <label className="flex gap-3">
                <input
                  onClick={() => selectCategory(el)}
                  type="radio"
                  name="category"
                  className="checkbox checkbox-neutral"
                  checked={selectedCategory?.documentId === el.documentId}
                  onChange={() => {
                    setSelectedCategory(el);
                    selectCategory(el);
                  }}
                />
                {el.name}
              </label>
            </div>
          ))}
          <button onClick={handleReset} className="btn btn-neutral">
            Reast
          </button>
        </div>
      </div>
    </div>
  );
}

export default CategoryFilter;
