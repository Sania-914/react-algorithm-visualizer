const ArrayBars = ({ array, activeBars, sortedBars }) => {

  return (
    <div className="flex items-end h-[400px] gap-[2px]">

      {array.map((value, index) => {

        let color = "bg-blue-500";

        if (activeBars.includes(index)) {
          color = "bg-red-500";
        }

        if (sortedBars.includes(index)) {
          color = "bg-green-500";
        }

        return (
          <div
            key={index}
            className={`${color} w-4`}
            style={{ height: `${value}px` }}
          ></div>
        );

      })}

    </div>
  );

};

export default ArrayBars;