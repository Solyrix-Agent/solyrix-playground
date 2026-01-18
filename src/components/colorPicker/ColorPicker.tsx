import { useState } from "react";

type ColorPickerProps = {
  colors: string[];
  selectedColor: string;
  onSelect: (color: string) => void;
};

export const ColorPicker = ({
  colors,
  selectedColor,
  onSelect,
}: ColorPickerProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const onMouseEnter = () => {
    setIsHovering(true);
  };
  const onMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <div
      className="flex flex-row gap-1.5 py-2 flex-wrap"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {colors.map((color) => {
        const isSelected = color === selectedColor;
        const saturation = !isHovering && !isSelected ? "saturate-75" : "";
        const borderColor = isSelected
          ? `ring-2 ring-navy-400`
          : "ring-1 ring-transparent";
        const opacity = isSelected ? `opacity-100` : "opacity-60";
        return (
          <div
            key={color}
            className={`${saturation} rounded-md p-0.5 ${borderColor} cursor-pointer hover:opacity-100 transition-all duration-200 ${opacity} hover:scale-105`}
            onClick={() => {
              onSelect(color);
            }}
          >
            <div className={`w-5 h-5 bg-${color}-500 rounded-sm shadow-sm`}></div>
          </div>
        );
      })}
    </div>
  );
};



