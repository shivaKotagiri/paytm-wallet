import { type ReactNode } from "react";

export function Card({
  title,
  children,
  href,
}: {
  title: string;
  children: ReactNode;
  href: string;
}) {
  return (
    <a
      className="block w-full p-4 transition-all duration-300 border border-gray-200 rounded-lg group sm:p-5 lg:p-6 sm:rounded-xl dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:shadow-md dark:hover:shadow-gray-900/25 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      href={`${href}?utm_source=create-turbo&utm_medium=with-tailwind&utm_campaign=create-turbo`}
      rel="noopener noreferrer"
      target="_blank"
    >
      <h2 className="mb-2 text-lg font-semibold text-gray-900 transition-colors sm:mb-3 sm:text-xl lg:text-2xl dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
        {title}
        <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none">
          →
        </span>
      </h2>
      <p className="m-0 text-sm leading-relaxed text-gray-600 transition-colors sm:text-base dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 line-clamp-3">
        {children}
      </p>
    </a>
  );
}