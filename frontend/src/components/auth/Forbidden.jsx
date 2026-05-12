export default function Forbidden() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">

      <h1 className="text-5xl font-bold text-red-500">
        403
      </h1>

      <p className="text-gray-500 mt-2">
        You are not authorized to access this page.
      </p>

    </div>
  );
}