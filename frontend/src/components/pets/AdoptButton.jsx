export default function AdoptButton({ status, requested, onClick }) {
  const isAdopted = status === "Adopted";

  const isRequested = requested || status === "Requested";

  return (
    <button
      onClick={onClick}
      disabled={isAdopted || isRequested}
      className={`
        w-full
        py-2
        rounded-lg
        font-semibold
        transition
        ${
          isAdopted
            ? "bg-red-500 text-white cursor-not-allowed"
            : isRequested
              ? "bg-yellow-500 text-white cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 text-white"
        }
      `}
    >
      {isAdopted
        ? "Adopted"
        : isRequested
          ? "Requested"
          : "Adopt"}
    </button>
  );
}