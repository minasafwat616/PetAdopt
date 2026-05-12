// src/components/AdminCard.jsx

export default function AdminCard({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border hover:shadow-xl transition-all duration-300">
      <h2 className="text-gray-500 text-sm font-medium mb-2">
        {title}
      </h2>

      <p className="text-3xl font-bold text-black">
        {value}
      </p>
    </div>
  );
}