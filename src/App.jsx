import axios from "axios";
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { MdOutlineFileDownload } from "react-icons/md";
const App = () => {
  const Api_Key = "Vp8duOlStzcI9THJmb5z6CFyuxh9Q4tCVSGL6fvvU9aJBOda5jhmvifJ";

  const [first, setfirst] = useState([]);
  const [loding, setLoding] = useState(false);
  const [lodmore, setLodmore] = useState(1)
  const [query, setQuery] = useState("")
const [searchTerm, setSearchTerm] = useState("computer");
  const fetchimg = async () => {
    try {
      setLoding(true);
      const options = {
        headers: {
          Authorization: Api_Key,
        },
      };
      const res = await axios.get(
  `https://api.pexels.com/v1/search?query=${searchTerm}&page=${lodmore}&per_page=19`,
  options
);

      setfirst(res.data.photos);
      console.log(res.data.photos);
    } catch (err) {
      toast.error("Error Of Image");
    } finally {
      setLoding(false);
    }
  };


  const lodemore=()=>{
   setLodmore(lodmore + 1)

  }
  const SubmitIn=(e)=>{
     e.preventDefault();
      setSearchTerm(query);
     fetchimg();    
     setQuery(""); 
  }

  useEffect(() => {
    fetchimg();
  }, [lodmore,searchTerm]);

  return (
    <>
      <div className="bg-gray-900 min-h-screen flex flex-col gap-7 items-center">
        <nav className="w-full p-4 py-3 px-9 bg-slate-900 flex mx-auto justify-between items-center ">

        
        <h2 className="text-2xl font-bold text-sky-400 ">📷Image Gallery</h2>

        <form action="" className="gap-3 flex"  onSubmit={SubmitIn} >
          <input
             value={query}
            onChange={((e)=> setQuery(e.target.value))}
            className="border border-gray-200 p-3 bg-gray-900 text-white rounded-lg w-[300px] "
            placeholder="Search img here"
          />
          <button className=" bg-indigo-600 via-blue-500 to-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:scale-105 transition-transform">
            Search
          </button>
        </form>
        </nav>

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 w-11/12 max-w-7xl mx-auto">
          {first.map((item, index) => (
            <div
              key={index}
              className="mb-4  bg-white text-black break-inside-avoid rounded-xl overflow-hidden"
            >
              <img
                src={item.src.medium}
                alt=""
                className="w-full rounded-3xl p-3 hover:scale-105 transition-transform duration-300"
              />
              <div className="flex justify-between  w-[90%] m-auto p-2">
                <h3 className="mr-5  mt-1 uppercase ">{item.photographer}</h3>
                <a
                  href={item.src.original}
                  target="_blank"
                  className="text-2xl cursor-pointer bg-green-400 w-[70px] rounded-sm hover:scale-110 transition-transform flex justify-center items-center "
                
                >
                  <MdOutlineFileDownload  />
                </a>
              </div>
              <div></div>
            </div>
          ))}
        </div>
  {
   loding&&
        <p className="text-gray-100">Loding..</p>
  }
        <p onClick={lodemore } className="text-gray-100 cursor-pointer mt-5 bg-pink-600 hover:scale-110 transition-transform  pl-5 pr-5 pb-1 text-xl rounded-sm">LoadMore</p>
        <ToastContainer />
      </div>
    </>
  );
};

export default App;
