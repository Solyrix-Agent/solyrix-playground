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
        const saturation = !isHovering && !isSelected ? "saturate-[0.4]" : "";
        const borderColor = isSelected
          ? `ring-1 ring-cream-300/40`
          : "ring-1 ring-transparent";
        const opacity = isSelected ? `opacity-100` : "opacity-50";
        return (
          <div
            key={color}
            className={`${saturation} rounded-md p-0.5 ${borderColor} cursor-pointer hover:opacity-100 transition-all duration-200 ${opacity} hover:scale-105`}
            onClick={() => {
              onSelect(color);
            }}
          >
            <div className={`w-5 h-5 bg-${color}-400 rounded-sm`}></div>
          </div>
        );
      })}
    </div>
  );
};


