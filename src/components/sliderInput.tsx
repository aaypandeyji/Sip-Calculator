import React from "react";

interface TSliderInputProps {
  title: string;
  type: string;
  min: number;
  max: number;
  value: number;
  setValue: (value: number) => void;
  step: number;
}

const SliderInput: React.FC<TSliderInputProps> = ({ title, type, min, max, value, setValue, step }) => {
  return (
      <div className="space-y-4">
        <div className="flex items-center justify-between space-x-4">
          <label className="text-sm font-medium text-gray-600 w-1/3">
            {title}
          </label>
          <div className="relative w-1/3">
            {/* For monthly investment */}
            {type === "₹" && (
              <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-lg">
                {type}
              </span>
            )}
            <input
              type="number"
              max={max}
              min={min}
              step={step}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="mt-1 pl-7 px-4 py-2 border border-green-600 rounded bg-green-100 w-full"
              style={{ appearance: "none" }}
            />
            {type !== "₹" && (
              <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-lg">
                {type}
              </span>
            )}
          </div>
        </div>
        
        <input 
          type="range"
          min={min} 
          max={max}
          step={step}
          value={value}
          className="mt-2 w-full border rounded-lg cursor-pointer"
          onChange={(e) => setValue(Number(e.target.value))}
        />
      </div>
  );
};

export default SliderInput;
