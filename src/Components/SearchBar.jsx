const SearchBar = () => {
  return (
    <form className="max-w-md mx-auto border p-4">
      <input className="border" type="text" placeholder="Search..." /> <br />
      <label className="flex items-center gap-2">
        <input type="checkbox" name="" id="" />
        Only show products in stock</label>
    </form>
  );
};

export default SearchBar;
