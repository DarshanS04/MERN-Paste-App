import {
  Calendar,
  Copy,
  Eye,
  PencilLine,
  Trash2
} from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  removeFromPastes,
  fetchPastes
} from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const dispatch = useDispatch();
  const { pastes, loading } = useSelector(
    (state) => state.paste
  );

  const [searchTerm, setSearchTerm] = useState("");

  /* ---------------- FETCH ALL PASTES ---------------- */
  useEffect(() => {
    dispatch(fetchPastes());
  }, [dispatch]);

  /* ---------------- DELETE ---------------- */
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this paste?")) {
      return;
    }
    dispatch(removeFromPastes(id));
  };

  /* ---------------- SEARCH ---------------- */
  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <p className="text-center mt-10">Loading pastes...</p>;
  }

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-3">

        {/* SEARCH */}
        <div className="w-full flex gap-3 px-4 py-2 rounded border mt-6">
          <input
            type="search"
            placeholder="Search paste here..."
            className="w-full bg-transparent focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* ALL PASTES */}
        <div className="flex flex-col border py-4 rounded">
          <h2 className="px-4 text-4xl font-bold border-b pb-4">
            All Pastes
          </h2>

          <div className="w-full px-4 pt-4 flex flex-col gap-y-5">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste._id}
                  className="border w-full flex flex-col sm:flex-row justify-between p-4 rounded"
                >
                  {/* TITLE + CONTENT */}
                  <div className="w-[50%] space-y-3">
                    <p className="text-4xl font-semibold">
                      {paste.title}
                    </p>
                    <p className="text-sm line-clamp-3 max-w-[80%] text-gray-500">
                      {paste.content}
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-col gap-y-4 sm:items-end">
                    <div className="flex gap-2 flex-wrap">

                      {/* EDIT */}
                      <Link
                        to={`/?pasteId=${paste._id}`}
                        className="p-2 border rounded hover:border-blue-500"
                      >
                        <PencilLine size={20} />
                      </Link>

                      {/* DELETE */}
                      <button
                        onClick={() => handleDelete(paste._id)}
                        className="p-2 border rounded hover:border-pink-500"
                      >
                        <Trash2 size={20} />
                      </button>

                      {/* VIEW */}
                      <Link
                        to={`/pastes/${paste._id}`}
                        target="_blank"
                        className="p-2 border rounded hover:border-orange-500"
                      >
                        <Eye size={20} />
                      </Link>

                      {/* COPY */}
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(paste.content);
                          toast.success("Copied to Clipboard");
                        }}
                        className="p-2 border rounded hover:border-green-500"
                      >
                        <Copy size={20} />
                      </button>
                    </div>

                    {/* DATE */}
                    <div className="flex gap-x-2 items-center">
                      <Calendar size={20} />
                      {FormatDate(paste.createdAt)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-2xl text-center w-full">
                No Data Found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;
