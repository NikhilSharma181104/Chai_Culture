import teaCup from "../assets/tea-cup.png";

const Navbar = () => {
  return (
    <nav className="flex justify-between px-10 pt-6 pb-3 items-center">
      <h1 className="font-sans text-xl text-royal-brown font-bold flex items-center gap-2">
        <img className="h-6 w-6" src={teaCup} alt="tea-cup" />
        Chai Culture
      </h1>

      <ul className="flex items-center space-x-6">
        {["Home", "About", "Contact"].map((item) => (
          <li
            key={item}
            className="relative font-sans font-semibold text-royal-brown cursor-pointer
                       after:content-[''] after:absolute after:left-0 after:-bottom-1
                       after:w-full after:h-[2px] after:bg-royal-brown
                       after:opacity-0 after:scale-x-0
                       after:transition-all after:duration-700 after:ease-in-out
                       after:origin-left
                       hover:after:opacity-100 hover:after:scale-x-100"
          >
            {item}
          </li>
        ))}
      </ul>

      <button
        type="submit"
        className="px-5 py-2 bg-royal-gold text-royal-brown font-medium rounded-lg
                   hover:bg-[#c4a030] transition-colors duration-700
                   font-sans shadow-lg shadow-royal-gold/10"
      >
        Notify Me
      </button>
    </nav>
  );
};

export default Navbar;
