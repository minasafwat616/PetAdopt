import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getMyPets,
  deletePet,
} from "../api/owner";

import ConfirmModal from "../components/auth/ConfirmModal";

const TABS = [
  "All",
  "Pending",
  "Approved",
  "Rejected",
];

export default function MyPetsList() {

  // =========================
  // STATES
  // =========================
  const [pets, setPets] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [activeTab, setActiveTab] =
    useState("All");

  // =========================
  // MODAL STATE
  // =========================
  const [openModal, setOpenModal] =
    useState(false);

  const [selectedPetId, setSelectedPetId] =
    useState(null);

  // =========================
  // FETCH PETS
  // =========================
  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true);

        const res =
          await getMyPets();

        setPets(
          res.data?.data || []
        );

      } catch (err) {

        console.log(
          "Fetch Pets Error:",
          err.response?.data ||
          err.message
        );

      } finally {

        setLoading(false);
      }
    };

    fetchData();

  }, []);

  // =========================
  // DELETE
  // =========================
  const handleOpenDelete = (id) => {

    setSelectedPetId(id);
    setOpenModal(true);
  };

  const handleConfirmDelete =
    async () => {

      try {

        await deletePet(
          selectedPetId
        );

        setPets((prev) =>
          prev.filter(
            (pet) =>
              pet.id !==
              selectedPetId
          )
        );

      } catch (err) {

        console.log(
          err.response?.data ||
          err.message
        );

      } finally {

        setOpenModal(false);
        setSelectedPetId(null);
      }
    };

  // =========================
  // FILTER
  // =========================
  const filteredPets =
    activeTab === "All"
      ? pets
      : pets.filter(
          (pet) =>
            pet.status
              ?.toLowerCase() ===
            activeTab.toLowerCase()
        );

  // =========================
  // STATUS STYLE
  // =========================
  const getStatusStyle = (
    status
  ) => {

    switch (
      status?.toLowerCase()
    ) {

      case "approved":
        return `
          bg-green-100
          text-green-700
        `;

      case "rejected":
        return `
          bg-red-100
          text-red-700
        `;

      default:
        return `
          bg-yellow-100
          text-yellow-700
        `;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* TITLE */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          My Pets
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all your pets
        </p>

      </div>

      {/* =========================
          TABS
      ========================= */}
      <div className="flex flex-wrap gap-3 mb-8">

        {TABS.map((tab) => (

          <button
            key={tab}
            onClick={() =>
              setActiveTab(tab)
            }
            className={`
              px-5
              py-2.5
              rounded-2xl
              text-sm
              font-semibold
              transition

              ${
                activeTab === tab
                  ? `
                    bg-blue-600
                    text-white
                    shadow-md
                  `
                  : `
                    bg-white
                    border
                    text-gray-700
                    hover:bg-gray-50
                  `
              }
            `}
          >
            {tab}
          </button>

        ))}

      </div>

      {/* =========================
          CONTENT
      ========================= */}
      {loading ? (

        <div className="text-center text-gray-500">
          Loading pets...
        </div>

      ) : filteredPets.length === 0 ? (

        <div
          className="
            bg-white
            rounded-2xl
            shadow-sm
            p-10
            text-center
          "
        >

          <p className="text-gray-500 text-lg">
            No pets found in this category.
          </p>

        </div>

      ) : (

        <div className="grid gap-5">

          {filteredPets.map((pet) => (

            <div
              key={pet.id}
              className="
                bg-white
                rounded-3xl
                shadow-md
                hover:shadow-lg
                transition
                duration-300
                p-6
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-5
              "
            >

              {/* INFO */}
              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  {pet.name}
                </h2>

                <div className="mt-3 space-y-1">

                  <p className="text-gray-600">
                    Age:{" "}
                    <span className="font-medium">
                      {pet.age}
                    </span>
                  </p>

                  <div className="flex items-center gap-2">

                    <span className="text-gray-600">
                      Status:
                    </span>

                    <span
                      className={`
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        font-semibold

                        ${getStatusStyle(
                          pet.status
                        )}
                      `}
                    >
                      {pet.status}
                    </span>

                  </div>

                </div>

              </div>

              {/* ACTIONS */}
  <div className="flex flex-wrap gap-3">

    {/* =========================
        PENDING ONLY
    ========================= */}
    {pet.status === "Pending" ? (
      <>

        {/* EDIT */}
        <Link
          to={`/editpets/${pet.id}`}
        >
          <button
            className="
              bg-green-600
              hover:bg-green-700
              text-white
              px-5
              py-2.5
              rounded-xl
              font-medium
              transition
            "
          >
            Edit
          </button>
        </Link>

        {/* DELETE */}
        <button
          onClick={() =>
            handleOpenDelete(
              pet.id
            )
          }
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-5
            py-2.5
            rounded-xl
            font-medium
            transition
          "
        >
          Delete
        </button>

      </>
    ) : (

      /* =========================
          APPROVED / REJECTED
      ========================= */
      <Link
        to={`/pets/${pet.id}`}
      >
        <button
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-5
            py-2.5
            rounded-xl
            font-medium
            transition
          "
        >
          Show Details
        </button>
      </Link>

    )}

  </div>
            </div>

          ))}

        </div>

      )}

      {/* =========================
          CONFIRM MODAL
      ========================= */}
      <ConfirmModal
        open={openModal}
        title="Delete Pet"
        message="Are you sure you want to delete this pet?"
        onCancel={() => {
          setOpenModal(false);
          setSelectedPetId(null);
        }}
        onConfirm={
          handleConfirmDelete
        }
      />

    </div>
  );
}