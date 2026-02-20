import { useNavigate } from "react-router";
import { useAppSelector } from "../hooks/useAppSelector";

const categories = [
  { title: "hollywood", color: "bg-blue-700",img : 'https://i0.wp.com/acousticguitar.com/wp-content/uploads/2023/02/7-Tips-to-Make-Cover-Songs-Feel-Like-Your-Own.jpg?ssl=1'},
  { title: "romantic", color: "bg-red-600"  ,img : 'https://i.pinimg.com/736x/3c/ee/6d/3cee6d295160f53a72efa01ecf94dac0.jpg'},
  { title: "bollywood", color: "bg-green-600",img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrvYLNfEmJ9Becf8ZUFhP0mXqCwj1HVm85xg&s' },
  { title: "liked", color: "bg-blue-700" ,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStAY6hcDQl-3qFnSuPGYMm8ugn_ScWyLhBHA&s'},
  { title: "recent", color: "bg-orange-700",img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiVnVBKBg_rUydsINcvkPwIYbZsOz2AysybA&s' },
  { title: "mood", color: "bg-slate-700",img:'https://cdn-images.dzcdn.net/images/cover/9f55f102b45a73a9c70fbe880ce6d6e7/0x1900-000000-80-0-0.jpg' },
  { title: "punjabi", color: "bg-pink-700",img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6lLEXq97pKkBcCb9ol7PtrwM8AkvH8a2WnQ&s' },
  { title: "haryanvi", color: "bg-indigo-700" ,img:'https://img.freepik.com/free-photo/black-model-posing-with-vinyls_23-2148171720.jpg?semt=ais_user_personalization&w=740&q=80'},

];

const Home = () => {
  const navigate = useNavigate();
  const search = useAppSelector(state => state.songs.searches);
  const list = useAppSelector(state => state.songs.all);

  const searchList = list.filter(song =>
  song.name.toLowerCase().includes(search.toLowerCase()) ||
  song.artist.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div className="h-[75vh] overflow-auto font-semibold tracking-tight bg-black py-3 text-white font-spotify flex flex-col">

      {/* Browse All */}
      {
        search.trim() == "" ? (
  <div className=" flex-1 overflow-y-auto">
        <h2 className="text-md font-semibold tracking-tight mb-3">Browse all</h2>

        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat, index) => (
            <div
            onClick={() => navigate(`${cat.title}`)}
            // onClick={() => navigate('/playsong')} 
              key={index}
              className={`${cat.color} rounded-md h-28 p-4 relative overflow-hidden shadow-lg`}
            >
              <h3 className="font-bold text-white text-base">
                {cat.title}
              </h3>

              {/* Decorative tilted square */}
              <div className="absolute right-[-20px] bottom-[-20px] w-24 h-24 bg-white/20 rotate-45 rounded-md">
              <img src={cat.img} alt="cover-img" className="h-full w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
        ) : (
            <div className="flex-1 space-y-5 py-3">
              {searchList?.map((song, index) => (
                <div key={index} onClick={() => navigate('/playsong')}  className="flex items-center justify-between">
                  
                  <div className="flex items-center gap-3">
                    
                    <img
                      src={song.img}
                      alt={song.name}
                      className="w-12 h-12 rounded-md object-cover"
                    />
                    <div>
                      <h3 className="text-white text-sm font-medium">{song.name}</h3>
                      <p className="text-gray-400 text-xs">song . {song.artist}</p>
                    </div>
                  </div>
      
               
                </div>
              ))}
            </div>
        )
      }
    


      {/* Bottom Nav */}
    
    </div>
  );
};

export default Home;
