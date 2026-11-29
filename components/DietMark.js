export default function DietMark({ type, withLabel = false }) {
  const veg = type === "veg";
  const label = veg ? "Vegetarian" : "Non-vegetarian";

  return (
    <span className="inline-flex items-center gap-1.5" title={label}>
      <span
        className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-2 ${
          veg ? "border-leaf-700" : "border-red-700"
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            veg ? "bg-leaf-700" : "bg-red-700"
          }`}
        />
      </span>
      {withLabel ? (
        <span className="text-xs font-medium uppercase tracking-wide text-stone-600">
          {veg ? "Veg" : "Non-Veg"}
        </span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </span>
  );
}
