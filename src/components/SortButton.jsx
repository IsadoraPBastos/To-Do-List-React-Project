const btnClasses =
  "bg-slate-700 p-1 px-2 rounded-md mx-5 text-white text-sm hover:cursor-pointer hover:bg-slate-500";

export default function SortButton({ sortOrder, children }) {
  return (
    <button className={btnClasses} onClick={sortOrder}>
      {children}
    </button>
  );
}
