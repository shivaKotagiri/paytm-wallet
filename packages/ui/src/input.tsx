import { ChangeEvent } from "react";

export default function Input({
  setChange,
  name,
  placeholder,
  type,
}: {
  setChange: React.Dispatch<React.SetStateAction<string>>;
  name: string;
  placeholder: string;
  type: string;
}) {
  const inputId = name.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col w-full gap-1 sm:gap-2">
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-gray-700 sm:text-base lg:text-lg dark:text-gray-200"
      >
        {name}
      </label>
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setChange(e.target.value)}
        className="w-full px-3 py-2 text-sm text-black transition-all bg-white border border-gray-300 rounded-lg shadow-sm outline-none dark:border-gray-700 dark:bg-gray-900 sm:px-4 sm:py-3 sm:text-base dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-600 hover:border-gray-400 dark:hover:border-gray-600"
      />
    </div>
  );
}