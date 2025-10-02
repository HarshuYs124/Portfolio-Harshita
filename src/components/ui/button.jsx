export function Button({ className = "", children, ...props }) {
  return (
    <button
      className={`inline-flex items-center px-4 py-2 border rounded-md font-medium shadow-sm transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
