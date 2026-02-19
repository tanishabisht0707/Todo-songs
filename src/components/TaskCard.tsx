      import { MdOutlineDelete } from "react-icons/md";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { deleteTodoClicked } from "../features/Slice";


interface Props {
  id : number;
  title: string;
  desc: string;
  bg: string;
}

const TaskCard = ({id, title, desc, bg }: Props) => {
  const disptach = useAppDispatch();
  const deleteTodo = () => {
    disptach(deleteTodoClicked({id}))
  }
  return (
    <div  style={{ backgroundColor: bg }} className={` rounded-xl p-4 relative`}>
      
      {/* Tags */}
      <div className="flex gap-2 mb-2">
        {/* {tags.map(tag => (
          <span
            key={tag}
            className="text-xs bg-white/70 px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))} */}
      </div>

      {/* Content */}
      <h3 className="font-semibold text-textDark mb-1">{title}</h3>
      <p className="text-sm text-gray-700 leading-snug mb-4">
        {desc}
      </p>

      

      {/* Menu */}
       <MdOutlineDelete onClick={deleteTodo} title="Delete" className="absolute top-4 text-gray-600 hover:text-gray-800 cursor-pointer right-4"/>
      {/* <span className="absolute top-4 bg-[#ec2c2c97] text-white text-sm w-5 h-5 flex items-center justify-center rounded-full right-4 text-gray-500">x</span> */}
    </div>
  );
};

export default TaskCard;
