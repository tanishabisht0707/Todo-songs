import { useRef, useEffect } from "react";
import type { FC } from "react";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { addTodo } from "./Slice";

interface AddTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddTodoModal: FC<AddTodoModalProps> = ({ isOpen, onClose }) => {
 
const randomColor = () => {
  const colors = [ "#fe765756",
  "#6de7be61",
  "#5270f463",
  "#f4d45359",
  "#ec2c2c5a",
  "#b274cb5c",
  "#45aca464",]

  return  colors[Math.floor(Math.random() * colors.length-1)]
}



  const titleRef = useRef<HTMLInputElement>(null);
  const descRef = useRef<HTMLTextAreaElement>(null);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (isOpen) {
      titleRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdd = () => {
    const title = titleRef.current?.value.trim();
    const desc = descRef.current?.value.trim();
    const bg = randomColor();
    if (!title) return;
   dispatch(addTodo({heading:title,message : desc,bg}))
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-t-3xl bg-white p-6 animate-slideUp">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">New Task 💙</h2>
          <button onClick={onClose} className="text-gray-400 text-xl">
            ✕
          </button>
        </div>

        {/* Title */}
        <input
          ref={titleRef}
          type="text"
          placeholder="Task title"
          className="w-full mb-3 rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Description */}
        <textarea
          ref={descRef}
          placeholder="Description..."
          rows={3}
          className="w-full rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 resize-none"
        />

        {/* Button */}
        <button
          onClick={() => {
            handleAdd();
          }}
          className="mt-5 w-full rounded-xl bg-blue-500 py-3 text-white font-medium active:scale-95 transition"
        >
          Add Task 
        </button>
      </div>
    </div>
  );
};

export default AddTodoModal;
