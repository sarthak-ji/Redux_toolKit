import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../Redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["Photos", "Videos", "GIFs"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.Search.activeTab);

  return (
    <div className="flex gap-6 p-10">
      {tabs.map(function (elem, idx) {
        return (
          <button
            className={`px-4 py-2 rounded ${(activeTab == elem ? 'bg-blue-400' : 'bg-gray-500')} cursor-pointer uppercase`}
            key={idx}
            onClick={() => {
              dispatch(setActiveTab(elem));
            }}
          >
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
