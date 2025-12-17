import { Copy, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  addToPastes,
  updatePastes,
  fetchPasteById
} from "../redux/pasteSlice";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [value, setValue] = useState("");
  const [title, setTitle] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const { currentPaste, loading } = useSelector(
    (state) => state.paste
  );

  /* ---------------- FETCH PASTE FOR EDIT ---------------- */
  useEffect(() => {
    if (pasteId) {
      dispatch(fetchPasteById(pasteId));
    }
  }, [pasteId, dispatch]);

  /* ---------------- PREFILL FORM ---------------- */
  useEffect(() => {
    if (currentPaste && pasteId) {
      setTitle(currentPaste.title);
      setValue(currentPaste.content);
    }
  }, [currentPaste, pasteId]);

  /* ---------------- CREATE / UPDATE ---------------- */
  const createPaste = () => {
    if (!title || !value) {
      toast.error("Title and content required");
      return;
    }

    if (pasteId) {
      // ✅ UPDATE
      dispatch(
        updatePastes({
          id: pasteId,
          data: { title, content: value }
        })
      );
    } else {
      // ✅ CREATE
      dispatch(
        addToPastes({
          title,
          content: value
        })
      );
    }

    resetPaste();
  };

  /* ---------------- RESET ---------------- */
  const resetPaste = () => {
    setTitle("");
    setValue("");
    setSearchParams({});
  };

  if (loading && pasteId) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-5 items-start">
        <div className="w-full flex gap-x-4 items-center">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${
              pasteId ? "w-[80%]" : "w-[85%]"
            } border rounded-md p-2`}
          />

          <button
            onClick={createPaste}
            className="bg-blue-700 text-white rounded px-5 py-2"
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>

          {pasteId && (
            <button
              onClick={resetPaste}
              className="bg-blue-700 text-white rounded px-3 py-2"
            >
              <PlusCircle size={20} />
            </button>
          )}
        </div>

        {/* EDITOR */}
        <div className="w-full flex flex-col border rounded">
          <div className="flex justify-between px-4 py-2 border-b">
            <div className="flex gap-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-400 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(value);
                toast.success("Copied to Clipboard");
              }}
            >
              <Copy size={20} />
            </button>
          </div>

          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={20}
            className="p-3"
            placeholder="Write your content here..."
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
