import { NavLink } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import AddTodoModal from "./AddTodoModal";
import { useEffect, useState } from "react";
import { useAppSelector } from "../hooks/useAppSelector";
import { searchTodo } from "./Slice";
import { useDispatch } from "react-redux";

const Dashboard = () => {

  const dispatch = useDispatch();
 


  const [open, setOpen] = useState(false);
  const {list} = useAppSelector((state) => state.todo);
  const todos = useAppSelector((state) => state.todo.filterList);
 useEffect(() => {
  localStorage.setItem('todos' , JSON.stringify(list));
  
  },[list,todos])


  return (
    <div className=" bg-bg App flex justify-center">
      <div className="w-[98%] bg-white p-3 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h1 className="text-lg font-semibold text-textDark">
              Hii 👋
            </h1>
          </div>
         
        </div>

        {/* Tabs */}
        <div className="flex gap-3  mb-5">
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/"
          >
            Tasks
          </NavLink>
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/songs"
          >
            Songs
          </NavLink>
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/donate"
          >
            Donate
          </NavLink>
        </div>

        {/* Section Header */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm font-semibold">
           {todos?.length} task
          </p>
          <input type="text" onChange={(e) => dispatch(searchTodo(e.target.value)) }  placeholder="search task"  className="text-xs py-1 px-2 rounded-md border border-blue-200 outline-none"/>
        </div>

        {/* Task Cards */}
<div className="space-y-4 h-[75vh] overflow-y-auto scrollbar-hide">
          {/* <TaskCard
          id={1}
            title="Drink Water"
            desc="Drink atleast 3 lter of water daily, keep hydreate yourself. The more your body will hydreate the more you look handsome and smart :)"
            bg="skyblue"
          />

          <TaskCard
          id={2}
            title="Eat Healthy"
            desc="Eat healthy food , don't dare to order from online or eat junk food. Eat fruits and vegetalbes eggs etc. take care of my maal :)"
            bg="pink"
          /> */}
          {todos.map((d) => (
            <TaskCard key={d.id} id={d.id} title={d.heading} desc={d.message} bg={d.bg} />
          ))}
        </div>

        {/* Floating Add Button */}
        <button
          onClick={() => setOpen(true)}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-14 h-14 bg-primaryBlue text-white rounded-full text-2xl shadow-lg"
        >
          +
        </button>
        <AddTodoModal
          isOpen={open}
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
};

export default Dashboard;
