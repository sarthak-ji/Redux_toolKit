import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../Redux/features/searchSlice";

const SearchBar = () => {

  // Two-way binding and form handling
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-3 justify-center bg-gray-200 p-4"
      >
        <input
          onChange={(e) => {
            setText(e.target.value);
          }}
          value={text}
          type="text"
          placeholder="Search anything here..."
          required
          className="w-2xl border-2 rounded-sm bg-gray-200 px-6 py-1"
        />
        <button className="bg-gray-300 border-2 rounded-sm px-3 cursor-pointer hover:bg-gray-400 active:bg-gray-500 ">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;