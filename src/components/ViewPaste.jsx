import { Copy } from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { fetchPasteById } from "../redux/pasteSlice";

const ViewPaste = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { currentPaste: paste, loading } = useSelector(
    (state) => state.paste
  );

  // ✅ FETCH PASTE BY ID
  useEffect(() => {
    dispatch(fetchPasteById(id));
  }, [dispatch, id]);

  if (loading || !paste) {
    return <p className="text-center mt-10">Loading paste...</p>;
  }

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-5 items-start">
        <input
          type="text"
          value={paste.title}
          disabled
          className="w-full text-black border border-input rounded-md p-2"
        />

        <div className="w-full flex flex-col rounded border backdrop-blur-2xl">
          <div className="flex items-center justify-between px-4 py-2 border-b">
            <div className="flex gap-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(paste.content);
                toast.success("Copied to Clipboard");
              }}
            >
              <Copy size={20} />
            </button>
          </div>

          <textarea
            value={paste.content}
            disabled
            rows={20}
            className="w-full p-3"
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
