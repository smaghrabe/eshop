import { Link } from "react-router-dom";
import logo from "../../public/pic/Logo.png";

import { CiHeart, CiUser } from "react-icons/ci";
import { GrCart } from "react-icons/gr";
import { IoMenu } from "react-icons/io5";
import { userCart, searchStore } from "../store";

function Header() {
  const { value: userProducts } = userCart();
  const { searchQuery, setSearchQuery } = searchStore();

  const handleSearch = function (e) {
    const query = e.target.value;
    setSearchQuery(query);
  };

  return (
    <header className="w-full bg-white flex justify-center p-4 border-b border-b-[#b5b5b5]">
      <div className="container flex justify-between items-center">
        <img src={logo} alt="Logo" />
        <input
          className="input bg-[#b5b5b5] hidden md:block"
          type="text"
          placeholder="search"
          value={searchQuery}
          onChange={handleSearch}
        />
        <nav className="hidden md:flex gap-13 items-center">
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
        </nav>

        <div className="hidden md:flex gap-6 items-center">
          <CiHeart className="text-[32px] font-bold" />

          <Link className="flex relative" to={"/cart"}>
            <GrCart className="text-[32px] font-bold" />
            {userProducts.length > 0 && (
              <span className="flex items-center justify-center bg-red-500 text-white w-[21px] h-[21px] rounded-full absolute top-[-7px] right-[-10px] text-[10px] font-bold">
                {userProducts.length}
              </span>
            )}
          </Link>

          <CiUser className="text-[32px] font-bold" />
        </div>
        <IoMenu className="flex md:hidden text-[32px]" />
      </div>
    </header>
  );
}

export default Header;
