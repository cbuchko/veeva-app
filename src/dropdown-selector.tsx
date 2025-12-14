import classNames from "classnames";
import { useEffect } from "react";

/**
 * this component was taken from one of my other projects to save time
 * ie. this code was written by me but not for this assignment
 */

type DropdownSelectorProps = {
  id: string;
  value: string;
  activeId?: string;
  setActiveId: (id?: string) => void;
  options: string[];
  onOptionSelect: (option: string) => void;
  width: number;
  label?: string;
  disabled?: boolean;
};

export const DropdownSelector = ({
  id,
  value: selectedOption,
  activeId,
  setActiveId,
  options,
  width,
  label,
  disabled,
  onOptionSelect,
}: DropdownSelectorProps) => {
  const isOpen = id === activeId;

  const handleOptionSelect = (option: string) => {
    onOptionSelect(option);
    setActiveId();
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const element = e.target as HTMLElement;
      const dropdownElement = document.querySelector(`#${id}`);
      if (element.contains(dropdownElement)) {
        setActiveId(undefined);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [id, setActiveId]);

  return (
    <div
      id={id}
      className={classNames("relative", {
        "opacity-50 pointer-events-none select-none": disabled,
      })}
      style={{ width: `${width}px` }}
    >
      <h5>{label}</h5>
      <button
        className={classNames(
          "border border-black rounded-sm py-1 px-2 flex justify-between items-center cursor-pointer w-full",
          { outline: isOpen }
        )}
        onClick={() => (isOpen ? setActiveId() : setActiveId(id))}
      >
        <div className="min-h-6">{selectedOption}</div>
      </button>
      {isOpen && (
        <div className="absolute mt-0.5 bg-white w-full border rounded-md z-100">
          {options.map((sign, idx) => (
            <div
              key={idx}
              onClick={() => handleOptionSelect(sign)}
              className="py-2 px-2 cursor-pointer hover:bg-gray-100 min-h-[40px]"
            >
              {sign}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
