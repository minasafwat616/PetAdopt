export default function RequestTabs({ activeTab, setActiveTab }) {

  const tabs = [
    { key: "pending", label: "Pending", color: "text-yellow-600" },
    { key: "adopters", label: "Adopters", color: "text-green-600" },
    { key: "owners", label: "Owners", color: "text-blue-600" },
  ];

  return (
    <div className="flex gap-3">

      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`
              px-5 py-2
              rounded-full
              text-sm
              font-medium
              transition
              border
              ${
                isActive
                  ? `${tab.color} border-current bg-white shadow`
                  : "text-gray-500 border-transparent hover:text-gray-800"
              }
            `}
          >
            {tab.label}
          </button>
        );
      })}

    </div>
  );
}