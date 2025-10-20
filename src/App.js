// import react from "react";
import React, { useEffect, useState } from "react";
import { useRef } from "react";
import { API_KEY, BASE_URL } from "./config";
import logo from "./no-profile-picture-icon.svg";
import { BrowserRouter, Router, Routes, Route, Link } from 'react-router-dom';
import VideoGrid from "./videogrid";
import VideoPage from "./components/VideoPage";

// import "./App.css";
function App() {
  // const [videos, setVideos] = useState([]);
  // const [loadMore, setLoadMore] = useState(false);
  // const [selectedVideoId, setSelectedVideoId] = useState(null);
  // let isInitialPageLoaded = React.useRef(false);

  // const [paginationMeta, setPaginationMeta] = useState({
  //   pageSize: 50,
  //   nextPageToken: null,
  //   totalVideos: 0
  // })

  // useEffect(() => {
  //   if (isInitialPageLoaded.current && !loadMore) {
  //     return;
  //   }

  //   let path = `${BASE_URL}/videos?part=snippet&chart=mostPopular&maxResults=${paginationMeta.pageSize}&regionCode=IN&key=${API_KEY}`;
  //   if (paginationMeta.nextPageToken) {
  //     path += `&pageToken=${paginationMeta.nextPageToken}`;
  //   }

  //   fetch(path)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data);
  //       setPaginationMeta({
  //         ...paginationMeta,
  //         nextPageToken: data.nextPageToken,
  //         totalVideos: data.pageInfo.totalResults,
  //       })
  //       setVideos((prevVideos) => {
  //         return [...prevVideos, ...data.items]
  //       });
  //       setLoadMore(false);
  //       isInitialPageLoaded.current = true;
  //     })
  //     .catch((err) => console.error("Error fetching videos:", err));
  // }, [loadMore]);
  const [width, setwidth] = useState("80px");
  const [display, setdisplay] = useState("none");
  const [display2, setdisplay2] = useState("block");
  // const [main_width, setmain_width] = useState("92vw");
  // const [translate, set_translate] = useState("translateX(0px)");
  // const [grid_col, setgrid_col] = useState("grid-cols-4");
  const [justifyContent, set_justifyContent] = useState("center");
  const [svgDisplay, setSvgDisplay] = useState("none");
  function toggleSidebar() {
    // setwidth(width === "5vw" ? "10vw": "5vw");
    // width === "5vw" ? (setwidth("10vw"), setmain_width("90vw")) : (setwidth("5vw"), setmain_width("95vw"));
    if (width === "80px") {
      setwidth("230px");
      // setmain_width("85vw");
      // set_translate("translateX(7vw)");
      // setgrid_col("grid-cols-3");
      set_justifyContent("flex-start");
      setSvgDisplay("inherit");
    }
    else {
      setwidth("80px");
      // setmain_width("92vw");
      // set_translate("translateX(0px)");
      // setgrid_col("grid-cols-4");
      set_justifyContent("center");
      setSvgDisplay("none");
    }
    setdisplay(display === "none" ? "block" : "none");
    setdisplay2(display2 === "block" ? "none" : "block");
  }
  return (
  <BrowserRouter>
  <Routes>
    <Route path="/watch/:id" element={<VideoPage />} />
    <Route path="/*" element={
    <div className="App width-[100vw] overflow-x-hidden p-[10px]">
      <nav className="flex justify-between align-center p-4  lg:ml-[80px] w-[100vw] lg:w-[92vw] h-[56px] box-border mb-[5px]">
        <div className="h-full flex align-center">
          <svg xmlns="http://www.w3.org/2000/svg" id="yt-ringo2-svg_yt6" width="93" height="20" viewBox="0 0 93 20" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "93px", height: "20px" }}>
            <g>
              <path d="M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z" fill="#FF0033"></path>
              <path d="M19 10L11.5 5.75V14.25L19 10Z" fill="white"></path>
            </g>
            <g id="youtube-paths_yt6">
              <path d="M37.1384 18.8999V13.4399L40.6084 2.09994H38.0184L36.6984 7.24994C36.3984 8.42994 36.1284 9.65994 35.9284 10.7999H35.7684C35.6584 9.79994 35.3384 8.48994 35.0184 7.22994L33.7384 2.09994H31.1484L34.5684 13.4399V18.8999H37.1384Z" fill="white"></path>
              <path d="M44.1003 6.29994C41.0703 6.29994 40.0303 8.04994 40.0303 11.8199V13.6099C40.0303 16.9899 40.6803 19.1099 44.0403 19.1099C47.3503 19.1099 48.0603 17.0899 48.0603 13.6099V11.8199C48.0603 8.44994 47.3803 6.29994 44.1003 6.29994ZM45.3903 14.7199C45.3903 16.3599 45.1003 17.3899 44.0503 17.3899C43.0203 17.3899 42.7303 16.3499 42.7303 14.7199V10.6799C42.7303 9.27994 42.9303 8.02994 44.0503 8.02994C45.2303 8.02994 45.3903 9.34994 45.3903 10.6799V14.7199Z" fill="white"></path>
              <path d="M52.2713 19.0899C53.7313 19.0899 54.6413 18.4799 55.3913 17.3799H55.5013L55.6113 18.8999H57.6012V6.53994H54.9613V16.4699C54.6812 16.9599 54.0312 17.3199 53.4212 17.3199C52.6512 17.3199 52.4113 16.7099 52.4113 15.6899V6.53994H49.7812V15.8099C49.7812 17.8199 50.3613 19.0899 52.2713 19.0899Z" fill="white"></path>
              <path d="M62.8261 18.8999V4.14994H65.8661V2.09994H57.1761V4.14994H60.2161V18.8999H62.8261Z" fill="white"></path>
              <path d="M67.8728 19.0899C69.3328 19.0899 70.2428 18.4799 70.9928 17.3799H71.1028L71.2128 18.8999H73.2028V6.53994H70.5628V16.4699C70.2828 16.9599 69.6328 17.3199 69.0228 17.3199C68.2528 17.3199 68.0128 16.7099 68.0128 15.6899V6.53994H65.3828V15.8099C65.3828 17.8199 65.9628 19.0899 67.8728 19.0899Z" fill="white"></path>
              <path d="M80.6744 6.26994C79.3944 6.26994 78.4744 6.82994 77.8644 7.73994H77.7344C77.8144 6.53994 77.8744 5.51994 77.8744 4.70994V1.43994H75.3244L75.3144 12.1799L75.3244 18.8999H77.5444L77.7344 17.6999H77.8044C78.3944 18.5099 79.3044 19.0199 80.5144 19.0199C82.5244 19.0199 83.3844 17.2899 83.3844 13.6099V11.6999C83.3844 8.25994 82.9944 6.26994 80.6744 6.26994ZM80.7644 13.6099C80.7644 15.9099 80.4244 17.2799 79.3544 17.2799C78.8544 17.2799 78.1644 17.0399 77.8544 16.5899V9.23994C78.1244 8.53994 78.7244 8.02994 79.3944 8.02994C80.4744 8.02994 80.7644 9.33994 80.7644 11.7299V13.6099Z" fill="white"></path>
              <path d="M92.6517 11.4999C92.6517 8.51994 92.3517 6.30994 88.9217 6.30994C85.6917 6.30994 84.9717 8.45994 84.9717 11.6199V13.7899C84.9717 16.8699 85.6317 19.1099 88.8417 19.1099C91.3817 19.1099 92.6917 17.8399 92.5417 15.3799L90.2917 15.2599C90.2617 16.7799 89.9117 17.3999 88.9017 17.3999C87.6317 17.3999 87.5717 16.1899 87.5717 14.3899V13.5499H92.6517V11.4999ZM88.8617 7.96994C90.0817 7.96994 90.1717 9.11994 90.1717 11.0699V12.0799H87.5717V11.0699C87.5717 9.13994 87.6517 7.96994 88.8617 7.96994Z" fill="white"></path>
            </g>
          </svg>
        </div>
        <div className="center hidden md:block">
          <div className="search-bar relative">
            <input type="text" placeholder="Search" className="bg-transparent  rounded-[40px]  border-[1px] border-[hsla(0, 0%, 100%, 0.01)] min-w-[300px] pl-[16px] pr-[4px] h-[40px]" />
            <button className="search-btn bg-[#121212] absolute right-0 rounded-tr-[40px] rounded-br-[40px] border-[1px] border-[hsla(0, 0%, 100%, 0.01)] bg-[hsla(0, 0%, 100%, 0.08)] w-[64px] h-[40px] ">
              <svg xmlns="http://www.w3.org/2000/svg" className="relative left-[16px]" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: 'none', display: 'inherit', width: '24px', height: '24px' }}><path clipRule="evenodd" d="M16.296 16.996a8 8 0 11.707-.708l3.909 3.91-.707.707-3.909-3.909zM18 11a7 7 0 00-14 0 7 7 0 1014 0z" fillRule="evenodd"></path></svg>
            </button>
          </div>
          <button className="mic-btn">
            <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: 'none', display: 'inherit', width: '100%', height: '100%' }}><path d="M12 3c-1.66 0-3 1.37-3 3.07v5.86c0 1.7 1.34 3.07 3 3.07s3-1.37 3-3.07V6.07C15 4.37 13.66 3 12 3zm6.5 9h-1c0 3.03-2.47 5.5-5.5 5.5S6.5 15.03 6.5 12h-1c0 3.24 2.39 5.93 5.5 6.41V21h2v-2.59c3.11-.48 5.5-3.17 5.5-6.41z"></path></svg>
          </button>
        </div>
        <div className="h-[40px] flex align-center">
          <ul className="flex justify-between items-center h-[100%] gap-[15px]">
            <li><button className="create-btn  bg-[#121212] border-none rounded-[40px] h-[40px] pl-[10px] pr-[10px]">
              <ul className="flex justify-between align-center">
                <li className="plus-icon"><svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: 'none', display: 'inherit', width: '24px', height: '24px' }}><path d="M20 12h-8v8h-1v-8H3v-1h8V3h1v8h8v1z" fill="white"></path></svg></li>
                <li className="create-text hidden lg:block">Create</li>
              </ul>
            </button></li>
            <li><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: 'none', display: 'inherit', width: '100%', height: '100%' }}><path clipRule="evenodd" d="m13.497 4.898.053.8.694.4C15.596 6.878 16.5 8.334 16.5 10v2.892c0 .997.27 1.975.784 2.83L18.35 17.5H5.649l1.067-1.778c.513-.855.784-1.833.784-2.83V10c0-1.666.904-3.122 2.256-3.902l.694-.4.053-.8c.052-.78.703-1.398 1.497-1.398.794 0 1.445.618 1.497 1.398ZM6 10c0-2.224 1.21-4.165 3.007-5.201C9.11 3.236 10.41 2 12 2c1.59 0 2.89 1.236 2.993 2.799C16.79 5.835 18 7.776 18 10v2.892c0 .725.197 1.436.57 2.058l1.521 2.535c.4.667-.08 1.515-.857 1.515H15c0 .796-.316 1.559-.879 2.121-.562.563-1.325.879-2.121.879s-1.559-.316-2.121-.879C9.316 20.56 9 19.796 9 19H4.766c-.777 0-1.257-.848-.857-1.515L5.43 14.95c.373-.622.57-1.333.57-2.058V10Zm4.5 9c0 .398.158.78.44 1.06.28.282.662.44 1.06.44s.78-.158 1.06-.44c.282-.28.44-.662.44-1.06h-3Z" fillRule="evenodd"></path></svg></li>
            <li className="right-nav-profile hidden lg:block"><img style={{ width: "auto", height: "30px", borderRadius: "50%" }} src={logo} alt="profile"></img></li>
            <li className="search-svg block lg:hidden"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: 'none', display: 'inherit', width: '24px', height: '24px' }}><path clipRule="evenodd" d="M16.296 16.996a8 8 0 11.707-.708l3.909 3.91-.707.707-3.909-3.909zM18 11a7 7 0 00-14 0 7 7 0 1014 0z" fillRule="evenodd"></path></svg></li>
          </ul>
        </div>
      </nav>
      <div className={`filter-bar lg:ml-[80px] mr-0 w-[100vw] `} >
        <ul className={`flex overflow-x-auto gap-[20px]`} style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              All
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Music
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Mixes
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]" >
            <button className="w-max">
              Psychology
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Web Development
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Comedy Clubs
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Computer Programming
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Dramedy
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Indian pop music
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Study Skills
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Intelligence
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Live
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Media Theories
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Soul Music
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Algebra
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Body-Building
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              React
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Recently Uploaded
            </button>
          </li>
          <li className="bg-[#121212] p-[8px] rounded-[10px]">
            <button className="w-max">
              Watched
            </button>
          </li>
        </ul>
      </div>
      <main className={` mr-0 lg:ml-[80px]`}>
        < VideoGrid />
        {/* <div className={`video-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-[16px]`}>
          {videos.map((video) => {
            const vid = video.id?.videoId || (typeof video.id === "string" ? video.id : video.id?.videoId || video.id);
            return(
            <div key={video.id} className="video-card hover:cursor-pointer">
              <img src={video.snippet.thumbnails.medium.url} alt={video.snippet.title} className="w-full rounded-[10px]" />
              <h3>{video.snippet.title}</h3>
              <p>
                <ul className="flex gap-[10px]">
                  <li>
                    <img src={logo} alt="Profile" className="w-[24px] h-[24px] rounded-[50%]" />
                  </li>
                  <li>
                    {video.snippet.channelTitle}
                  </li>
                </ul>
              </p>
            </div>
            );
          })} */}
          {/* {videos.map((video) => {
            const vid = video.id?.videoId || (typeof video.id === "string" ? video.id : video.id?.videoId || video.id);
            return (
              <div key={vid} className="video-card">
                
                <div className="video-thumb" style={{ position: "relative", paddingTop: "56.25%" }}>
                  <iframe
                    title={video.snippet.title}
                    src={`https://www.youtube.com/embed/${vid}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  />
                </div>

                <h3>{video.snippet.title}</h3>
                <p>
                  <ul className="flex gap-[10px]">
                    <li>
                      <img src={logo} alt="Profile" className="w-[24px] h-[24px] rounded-[50%]" />
                    </li>
                    <li>{video.snippet.channelTitle}</li>
                  </ul>
                </p>
              </div>
            );
          })} */}
          {/* {paginationMeta.nextPageToken && (
            <button style={{
              height: "40px",
              width: "120px",
              padding: "10px",
              color: "white",
              backgroundColor: "#121212",
              border: "none",
              borderRadius: "20px",
            }} onClick={() => {
              setLoadMore(true);
            }}>
              Load More
            </button>
          )
          }
        </div> */}
      </main>
      <div className={`sidebar ml-auto hidden lg:block fixed mr-0 top-0 h-[100vh]  bg-black overflow-y-auto  `} style={{ width: width, webkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
        <div className={`sidebar-svg flex items-center p-[10px] gap-[20px]`} style={{ justifyContent: justifyContent }}>
          <button className="sidebar-btn" onClick={toggleSidebar}>
            <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z" fill="white"></path></svg>
          </button>
          <svg xmlns="http://www.w3.org/2000/svg" id="yt-ringo2-svg_yt6" width="93" height="20" viewBox="0 0 93 20" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: svgDisplay, width: "93px", height: "20px" }}>
            <g>
              <path d="M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z" fill="#FF0033"></path>
              <path d="M19 10L11.5 5.75V14.25L19 10Z" fill="white"></path>
            </g>
            <g id="youtube-paths_yt6">
              <path d="M37.1384 18.8999V13.4399L40.6084 2.09994H38.0184L36.6984 7.24994C36.3984 8.42994 36.1284 9.65994 35.9284 10.7999H35.7684C35.6584 9.79994 35.3384 8.48994 35.0184 7.22994L33.7384 2.09994H31.1484L34.5684 13.4399V18.8999H37.1384Z" fill="white"></path>
              <path d="M44.1003 6.29994C41.0703 6.29994 40.0303 8.04994 40.0303 11.8199V13.6099C40.0303 16.9899 40.6803 19.1099 44.0403 19.1099C47.3503 19.1099 48.0603 17.0899 48.0603 13.6099V11.8199C48.0603 8.44994 47.3803 6.29994 44.1003 6.29994ZM45.3903 14.7199C45.3903 16.3599 45.1003 17.3899 44.0503 17.3899C43.0203 17.3899 42.7303 16.3499 42.7303 14.7199V10.6799C42.7303 9.27994 42.9303 8.02994 44.0503 8.02994C45.2303 8.02994 45.3903 9.34994 45.3903 10.6799V14.7199Z" fill="white"></path>
              <path d="M52.2713 19.0899C53.7313 19.0899 54.6413 18.4799 55.3913 17.3799H55.5013L55.6113 18.8999H57.6012V6.53994H54.9613V16.4699C54.6812 16.9599 54.0312 17.3199 53.4212 17.3199C52.6512 17.3199 52.4113 16.7099 52.4113 15.6899V6.53994H49.7812V15.8099C49.7812 17.8199 50.3613 19.0899 52.2713 19.0899Z" fill="white"></path>
              <path d="M62.8261 18.8999V4.14994H65.8661V2.09994H57.1761V4.14994H60.2161V18.8999H62.8261Z" fill="white"></path>
              <path d="M67.8728 19.0899C69.3328 19.0899 70.2428 18.4799 70.9928 17.3799H71.1028L71.2128 18.8999H73.2028V6.53994H70.5628V16.4699C70.2828 16.9599 69.6328 17.3199 69.0228 17.3199C68.2528 17.3199 68.0128 16.7099 68.0128 15.6899V6.53994H65.3828V15.8099C65.3828 17.8199 65.9628 19.0899 67.8728 19.0899Z" fill="white"></path>
              <path d="M80.6744 6.26994C79.3944 6.26994 78.4744 6.82994 77.8644 7.73994H77.7344C77.8144 6.53994 77.8744 5.51994 77.8744 4.70994V1.43994H75.3244L75.3144 12.1799L75.3244 18.8999H77.5444L77.7344 17.6999H77.8044C78.3944 18.5099 79.3044 19.0199 80.5144 19.0199C82.5244 19.0199 83.3844 17.2899 83.3844 13.6099V11.6999C83.3844 8.25994 82.9944 6.26994 80.6744 6.26994ZM80.7644 13.6099C80.7644 15.9099 80.4244 17.2799 79.3544 17.2799C78.8544 17.2799 78.1644 17.0399 77.8544 16.5899V9.23994C78.1244 8.53994 78.7244 8.02994 79.3944 8.02994C80.4744 8.02994 80.7644 9.33994 80.7644 11.7299V13.6099Z" fill="white"></path>
              <path d="M92.6517 11.4999C92.6517 8.51994 92.3517 6.30994 88.9217 6.30994C85.6917 6.30994 84.9717 8.45994 84.9717 11.6199V13.7899C84.9717 16.8699 85.6317 19.1099 88.8417 19.1099C91.3817 19.1099 92.6917 17.8399 92.5417 15.3799L90.2917 15.2599C90.2617 16.7799 89.9117 17.3999 88.9017 17.3999C87.6317 17.3999 87.5717 16.1899 87.5717 14.3899V13.5499H92.6517V11.4999ZM88.8617 7.96994C90.0817 7.96994 90.1717 9.11994 90.1717 11.0699V12.0799H87.5717V11.0699C87.5717 9.13994 87.6517 7.96994 88.8617 7.96994Z" fill="white"></path>
            </g>
          </svg>
        </div>
        <div className="sidebar-items  w-[80px] justify-start" style={{ display: display2 }}>
          <ul className="w-[100%]">
            <li className="item 1 hover:bg-[#222] rounded-[5px] p-[10px] w-[100%]">
              <ul className="flex flex-col justify-center items-center w-[100%]">
                <li className="home-svg"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clipRule="evenodd" d="M22.146 11.146a.5.5 0 01-.353.854H20v7.5a1.5 1.5 0 01-1.5 1.5H14v-8h-4v8H5.5A1.5 1.5 0 014 19.5V12H2.207a.5.5 0 01-.353-.854L12 1l10.146 10.146Z" fillRule="evenodd"></path></svg></li>
                <li className="text-[10px]">Home</li>
              </ul>
            </li>
            <li className="item 2 hover:bg-[#222] rounded-[5px] p-[10px] w-[100%]">
              <ul className="w-[100%] flex flex-col justify-center items-center">
                <li className="shorts-svg"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="m7.61 15.719.392-.22v-2.24l-.534-.228-.942-.404c-.869-.372-1.4-1.15-1.446-1.974-.047-.823.39-1.642 1.203-2.097h.001L15.13 3.59c1.231-.689 2.785-.27 3.466.833.652 1.058.313 2.452-.879 3.118l-1.327.743-.388.217v2.243l.53.227.942.404c.869.372 1.4 1.15 1.446 1.974.047.823-.39 1.642-1.203 2.097l-.002.001-8.845 4.964-.001.001c-1.231.688-2.784.269-3.465-.834-.652-1.058-.313-2.451.879-3.118l1.327-.742Zm1.993 6.002c-1.905 1.066-4.356.46-5.475-1.355-1.057-1.713-.548-3.89 1.117-5.025a4.14 4.14 0 01.305-.189l1.327-.742-.942-.404a4.055 4.055 0 01-.709-.391c-.963-.666-1.578-1.718-1.644-2.877-.08-1.422.679-2.77 1.968-3.49l8.847-4.966c1.905-1.066 4.356-.46 5.475 1.355 1.057 1.713.548 3.89-1.117 5.025a4.074 4.074 0 01-.305.19l-1.327.742.942.403c.253.109.49.24.709.392.963.666 1.578 1.717 1.644 2.876.08 1.423-.679 2.77-1.968 3.491l-8.847 4.965ZM10 14.567a.25.25 0 00.374.217l4.45-2.567a.25.25 0 000-.433l-4.45-2.567a.25.25 0 00-.374.216v5.134Z" fill-rule="evenodd"></path></svg></li>
                <li className="text-[10px]">Shorts</li>
              </ul>
            </li>
            <li className="item 3 hover:bg-[#222] rounded-[5px] p-[10px] w-[100%]">
              <ul className="w-[100%] flex flex-col justify-center items-center">
                <li className="subscriptions-svg"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M4 4.5A1.5 1.5 0 015.5 3h13A1.5 1.5 0 0120 4.5H4Zm16.5 3h-17v11h17v-11ZM3.5 6A1.5 1.5 0 002 7.5v11A1.5 1.5 0 003.5 20h17a1.5 1.5 0 001.5-1.5v-11A1.5 1.5 0 0020.5 6h-17Zm7.257 4.454a.5.5 0 00-.757.43v4.233a.5.5 0 00.757.429L15 13l-4.243-2.546Z" fill-rule="evenodd"></path></svg></li>
                <li className="text-[10px]">Subscriptions</li>
              </ul>
            </li>
            <li className="item 4 hover:bg-[#222] rounded-[5px] p-[10px] w-[100%]">
              <ul className="w-[100%] flex flex-col justify-center items-center">
                <li className="profile-svg"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M12 20.5c1.894 0 3.643-.62 5.055-1.666a5.5 5.5 0 00-10.064-.105.755.755 0 01-.054.099A8.462 8.462 0 0012 20.5Zm4.079-5.189a7 7 0 012.142 2.48 8.5 8.5 0 10-12.443 0 7 7 0 0110.3-2.48ZM12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Zm2-12.5a2 2 0 11-4 0 2 2 0 014 0Zm1.5 0a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0Z" fill-rule="evenodd"></path></svg></li>
                <li className="text-[10px]">Profile</li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="sidebar-items-2" style={{ display: display }}>
          <ul >
            <li className="hover:bg-[#222] rounded-[5px] min-h-[40px] flex justify-center items-center p-[10px]">
              <div className="item-home l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg className="home-svg2" xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clipRule="evenodd" d="M22.146 11.146a.5.5 0 01-.353.854H20v7.5a1.5 1.5 0 01-1.5 1.5H14v-8h-4v8H5.5A1.5 1.5 0 014 19.5V12H2.207a.5.5 0 01-.353-.854L12 1l10.146 10.146Z" fillRule="evenodd"></path></svg>
              </div>
              <div className="home-text-svg flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Home</p>
              </div>

            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[40px] flex justify-center items-center p-[10px]">

              <div className="shorts-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="m7.61 15.719.392-.22v-2.24l-.534-.228-.942-.404c-.869-.372-1.4-1.15-1.446-1.974-.047-.823.39-1.642 1.203-2.097h.001L15.13 3.59c1.231-.689 2.785-.27 3.466.833.652 1.058.313 2.452-.879 3.118l-1.327.743-.388.217v2.243l.53.227.942.404c.869.372 1.4 1.15 1.446 1.974.047.823-.39 1.642-1.203 2.097l-.002.001-8.845 4.964-.001.001c-1.231.688-2.784.269-3.465-.834-.652-1.058-.313-2.451.879-3.118l1.327-.742Zm1.993 6.002c-1.905 1.066-4.356.46-5.475-1.355-1.057-1.713-.548-3.89 1.117-5.025a4.14 4.14 0 01.305-.189l1.327-.742-.942-.404a4.055 4.055 0 01-.709-.391c-.963-.666-1.578-1.718-1.644-2.877-.08-1.422.679-2.77 1.968-3.49l8.847-4.966c1.905-1.066 4.356-.46 5.475 1.355 1.057 1.713.548 3.89-1.117 5.025a4.074 4.074 0 01-.305.19l-1.327.742.942.403c.253.109.49.24.709.392.963.666 1.578 1.717 1.644 2.876.08 1.423-.679 2.77-1.968 3.491l-8.847 4.965ZM10 14.567a.25.25 0 00.374.217l4.45-2.567a.25.25 0 000-.433l-4.45-2.567a.25.25 0 00-.374.216v5.134Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="shorts-text-svg flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Shorts</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[40px] flex justify-center items-center p-[10px]">
              <div className="subscriptions-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M4 4.5A1.5 1.5 0 015.5 3h13A1.5 1.5 0 0120 4.5H4Zm16.5 3h-17v11h17v-11ZM3.5 6A1.5 1.5 0 002 7.5v11A1.5 1.5 0 003.5 20h17a1.5 1.5 0 001.5-1.5v-11A1.5 1.5 0 0020.5 6h-17Zm7.257 4.454a.5.5 0 00-.757.43v4.233a.5.5 0 00.757.429L15 13l-4.243-2.546Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="subscriptions-text-svg flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Subscriptions</p>
              </div>

            </li>
          </ul>
          <div className="m-[10px]"><hr /></div>
          <ul>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px]">
              <div className="you-text flex items-center mt-[5px]">
                <p>You</p>
                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 0 16 16" width="16" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "16px", height: "16px" }}><path d="M4.97 12.65 9.62 8 4.97 3.35l.71-.71L11.03 8l-5.35 5.35-.71-.7z" fill="white"></path></svg>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[40px] flex justify-center items-center p-[10px]">
              <div className="history-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M14.203 4.83c-1.74-.534-3.614-.418-5.274.327-1.354.608-2.49 1.6-3.273 2.843H8.25c.414 0 .75.336.75.75s-.336.75-.75.75H3V4.25c0-.414.336-.75.75-.75s.75.336.75.75v2.775c.935-1.41 2.254-2.536 3.815-3.236 1.992-.894 4.241-1.033 6.328-.392 2.088.641 3.87 2.02 5.017 3.878 1.146 1.858 1.578 4.07 1.215 6.223-.364 2.153-1.498 4.1-3.19 5.48-1.693 1.379-3.83 2.095-6.012 2.016-2.182-.08-4.26-.949-5.849-2.447-1.588-1.499-2.578-3.523-2.784-5.697-.039-.412.264-.778.676-.817.412-.04.778.263.818.675.171 1.812.996 3.499 2.32 4.748 1.323 1.248 3.055 1.973 4.874 2.04 1.818.065 3.598-.532 5.01-1.681 1.41-1.15 2.355-2.773 2.657-4.567.303-1.794-.056-3.637-1.012-5.186-.955-1.548-2.44-2.697-4.18-3.231ZM12.75 7.5c0-.414-.336-.75-.75-.75s-.75.336-.75.75v4.886l.314.224 3.5 2.5c.337.241.806.163 1.046-.174.241-.337.163-.806-.174-1.046l-3.186-2.276V7.5Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="history-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">History</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="playlists-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M3.75 5c-.414 0-.75.336-.75.75s.336.75.75.75h16.5c.414 0 .75-.336.75-.75S20.664 5 20.25 5H3.75Zm0 4c-.414 0-.75.336-.75.75s.336.75.75.75h16.5c.414 0 .75-.336.75-.75S20.664 9 20.25 9H3.75Zm0 4c-.414 0-.75.336-.75.75s.336.75.75.75h8.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75h-8.5Zm8.5 4c.414 0 .75.336.75.75s-.336.75-.75.75h-8.5c-.414 0-.75-.336-.75-.75s.336-.75.75-.75h8.5Zm3.498-3.572c-.333-.191-.748.05-.748.434v6.276c0 .384.415.625.748.434L22 17l-6.252-3.572Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="playlists-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Playlists</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="your-videos-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M3.5 5.5h17v13h-17v-13ZM2 5.5C2 4.672 2.672 4 3.5 4h17c.828 0 1.5.672 1.5 1.5v13c0 .828-.672 1.5-1.5 1.5h-17c-.828 0-1.5-.672-1.5-1.5v-13Zm7.748 2.927c-.333-.19-.748.05-.748.435v6.276c0 .384.415.625.748.434L16 12 9.748 8.427Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="your-videos-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Your videos</p>
              </div>

            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="your-courses-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "100%", height: "100%" }}><path d="M11.485 2.143 1.486 8.148a1 1 0 000 1.715L5 11.968v4.957a2 2 0 00.992 1.73l5.504 3.21a1 1 0 001.008 0l5.504-3.212A2 2 0 0019 16.926V11.97l2-1.2V18a1 1 0 002 0V9a1 1 0 00-.485-.852l-10-6.005a1 1 0 00-1.03 0ZM3.944 9.005 12 4.167l8.057 4.837L12 13.834l-8.056-4.83Zm8.57 6.852L17 13.167v3.759l-5 2.917-5-2.917v-3.758l4.486 2.69a1 1 0 001.028-.001Z" fill="white"></path></svg>
              </div>
              <div className="your-courses-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Your courses</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="your-courses-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M20.5 12c0 4.694-3.806 8.5-8.5 8.5S3.5 16.694 3.5 12 7.306 3.5 12 3.5s8.5 3.806 8.5 8.5Zm1.5 0c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-9.25-5c0-.414-.336-.75-.75-.75s-.75.336-.75.75v5.375l.3.225 4 3c.331.248.802.181 1.05-.15.248-.331.181-.801-.15-1.05l-3.7-2.775V7Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="your-courses-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Watch later</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="liked-videos-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M14.813 5.018 14.41 6.5 14 8h5.192c.826 0 1.609.376 2.125 1.022.711.888.794 2.125.209 3.101L21 13l.165.413c.519 1.296.324 2.769-.514 3.885l-.151.202v.5c0 1.657-1.343 3-3 3H5c-1.105 0-2-.895-2-2v-8c0-1.105.895-2 2-2h2v.282c0-.834.26-1.647.745-2.325L12 1l1.1.472c1.376.59 2.107 2.103 1.713 3.546ZM7 10.5H5c-.276 0-.5.224-.5.5v8c0 .276.224.5.5.5h2v-9Zm10.5 9h-9V9.282c0-.521.163-1.03.466-1.453l3.553-4.975c.682.298 1.043 1.051.847 1.77l-.813 2.981c-.123.451-.029.934.255 1.305.284.372.725.59 1.192.59h5.192c.37 0 .722.169.954.459.32.399.357.954.094 1.393l-.526.876c-.241.402-.28.894-.107 1.33l.165.412c.324.81.203 1.73-.32 2.428l-.152.202c-.195.26-.3.575-.3.9v.5c0 .828-.672 1.5-1.5 1.5Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="liked-videos-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Liked Videos</p>
              </div>
            </li>
          </ul>
          <div className="m-[10px]"><hr /></div>
          <ul>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px]">
              <div className="subscriptions-text flex items-center mt-[5px]">
                <p>Subscriptions</p>
                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 0 16 16" width="16" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "16px", height: "16px" }}><path d="M4.97 12.65 9.62 8 4.97 3.35l.71-.71L11.03 8l-5.35 5.35-.71-.7z" fill="white"></path></svg>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="channelname-1-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <img src={logo} alt="profile-pic" className="w-[24px] h-[24px] rounded-[50%] "></img>
              </div>
              <div className="channelname-1-text-container flex items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Channel-1</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="channelname-2-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <img src={logo} alt="profile-pic" className="w-[24px] h-[24px] rounded-[50%]"></img>
              </div>
              <div className="channelname-2-text-container flex items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Channel-2</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="channelname-3-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <img src={logo} alt="profile-pic" className="w-[24px] h-[24px] rounded-[50%]"></img>
              </div>
              <div className="channelname-3-text-container flex items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Channel-3</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="channelname-4-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <img src={logo} alt="profile-pic" className="w-[24px] h-[24px] rounded-[50%]"></img>
              </div>
              <div className="channelname-4-text-container flex items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Channel-4</p>
              </div>
            </li>
          </ul>
          <div className="m-[10px]"><hr /></div>
          <ul>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="settings-svgg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="m14.302 6.457-.668-.278L12.87 3.5h-1.737l-.766 2.68-.668.277c-.482.2-.934.463-1.344.778l-.575.44-2.706-.677-.868 1.504 1.938 2.003-.093.716c-.033.255-.05.514-.05.779 0 .264.017.524.05.779l.093.716-1.938 2.003.868 1.504 2.706-.677.575.44c.41.315.862.577 1.344.778l.668.278.766 2.679h1.737l.765-2.68.668-.277c.483-.2.934-.463 1.345-.778l.574-.44 2.706.677.869-1.504-1.938-2.003.092-.716c.033-.255.05-.514.05-.779 0-.264-.017-.524-.05-.779l-.092-.716 1.938-2.003-.869-1.504-2.706.677-.574-.44c-.41-.315-.862-.577-1.345-.778Zm4.436.214Zm-3.86-1.6-.67-2.346c-.123-.429-.516-.725-.962-.725h-2.492c-.446 0-.838.296-.961.725l-.67 2.347c-.605.251-1.17.58-1.682.972l-2.37-.593c-.433-.108-.885.084-1.108.47L2.717 8.08c-.223.386-.163.874.147 1.195l1.698 1.755c-.04.318-.062.642-.062.971 0 .329.021.653.062.97l-1.698 1.756c-.31.32-.37.809-.147 1.195l1.246 2.158c.223.386.675.578 1.109.47l2.369-.593c.512.393 1.077.72 1.681.972l.67 2.347c.124.429.516.725.962.725h2.492c.446 0 .839-.296.961-.725l.67-2.347c.605-.251 1.17-.58 1.682-.972l2.37.593c.433.108.885-.084 1.109-.47l1.245-2.158c.223-.386.163-.874-.147-1.195l-1.698-1.755c.04-.318.062-.642.062-.971 0-.329-.021-.653-.062-.97l1.698-1.756c.31-.32.37-.809.147-1.195L20.038 5.92c-.224-.386-.676-.578-1.11-.47l-2.369.593c-.512-.393-1.077-.72-1.681-.972ZM15.5 12c0 1.933-1.567 3.5-3.5 3.5S8.5 13.933 8.5 12s1.567-3.5 3.5-3.5 3.5 1.567 3.5 3.5ZM14 12c0 1.105-.895 2-2 2s-2-.895-2-2 .895-2 2-2 2 .895 2 2Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="settings-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Settings</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[20px] flex justify-center items-center p-[10px]">
              <div className="report-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M4.75 3H4v18.25c0 .414.336.75.75.75s.75-.336.75-.75V14H11l.585 1.17c.254.509.774.83 1.342.83H18.5c.828 0 1.5-.672 1.5-1.5v-8c0-.828-.672-1.5-1.5-1.5H13l-.585-1.17C12.16 3.32 11.64 3 11.073 3H4.75Zm.75 9.5h6.427l.415.83.585 1.17H18.5v-8h-6.427l-.415-.83-.585-1.17H5.5v8Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="report-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Report</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[10px] flex justify-center items-center p-[10px]">
              <div className="Help-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M3.5 12c0 4.694 3.806 8.5 8.5 8.5s8.5-3.806 8.5-8.5-3.806-8.5-8.5-8.5S3.5 7.306 3.5 12ZM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm2.245 7.505v-.003l-.003-.045c-.004-.044-.012-.114-.03-.2-.034-.174-.103-.4-.234-.619-.234-.39-.734-.883-1.978-.883s-1.744.494-1.978.883c-.131.22-.2.445-.235.62-.017.085-.025.155-.029.2l-.003.044v.004c-.004.415-.34.749-.755.749-.417 0-.755-.338-.755-.755H9h-.755v-.022l.001-.036.008-.114c.008-.092.023-.218.053-.367.058-.294.177-.694.42-1.1.517-.86 1.517-1.616 3.273-1.616 1.756 0 2.756.756 3.272 1.617.244.405.363.805.421 1.1.03.148.046.274.053.366l.008.114v.036l.001.013v.008L15 9.5h.755c0 .799-.249 1.397-.676 1.847-.374.395-.853.634-1.202.808l-.04.02c-.398.2-.646.333-.82.516-.136.143-.262.358-.262.809 0 .417-.338.755-.755.755s-.755-.338-.755-.755c0-.799.249-1.397.676-1.847.374-.395.853-.634 1.202-.808l.04-.02c.398-.2.646-.333.82-.516.135-.143.261-.356.262-.804ZM12 18.25c.69 0 1.25-.56 1.25-1.25s-.56-1.25-1.25-1.25-1.25.56-1.25 1.25.56 1.25 1.25 1.25Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="Help-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Help</p>
              </div>
            </li>
            <li className="hover:bg-[#222] rounded-[5px] min-h-[10px] flex justify-center items-center p-[10px]">
              <div className="Send-Feedback-svg-container l-0 mr-auto flex items-center w-[24px] h-[24px]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M6.379 17.5H19c.276 0 .5-.224.5-.5V5c0-.276-.224-.5-.5-.5H5c-.276 0-.5.224-.5.5v14.379l1.44-1.44.439-.439Zm-1.879 4-.033.033-.26.26-.353.353c-.315.315-.854.092-.854-.353V5c0-1.105.895-2 2-2h14c1.105 0 2 .895 2 2v12c0 1.105-.895 2-2 2H7l-2.5 2.5ZM12 6c.552 0 1 .448 1 1v4c0 .552-.448 1-1 1s-1-.448-1-1V7c0-.552.448-1 1-1Zm0 9.75c.69 0 1.25-.56 1.25-1.25s-.56-1.25-1.25-1.25-1.25.56-1.25 1.25.56 1.25 1.25 1.25Z" fill-rule="evenodd"></path></svg>
              </div>
              <div className="Send-Feedback-text-container flex justify-center items-center h-full l-0 mr-auto">
                <p className="text-[14px]">Send Feedback</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className={'bottom-bar fixed bottom-0 w-[100vw] bg-black h-[56px] flex justify-between items-center border-[1px] lg:hidden z-10000 '}>
        <div className="home-svg"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clipRule="evenodd" d="M22.146 11.146a.5.5 0 01-.353.854H20v7.5a1.5 1.5 0 01-1.5 1.5H14v-8h-4v8H5.5A1.5 1.5 0 014 19.5V12H2.207a.5.5 0 01-.353-.854L12 1l10.146 10.146Z" fillRule="evenodd"></path></svg></div>
        <div className="shorts-svg"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="m7.61 15.719.392-.22v-2.24l-.534-.228-.942-.404c-.869-.372-1.4-1.15-1.446-1.974-.047-.823.39-1.642 1.203-2.097h.001L15.13 3.59c1.231-.689 2.785-.27 3.466.833.652 1.058.313 2.452-.879 3.118l-1.327.743-.388.217v2.243l.53.227.942.404c.869.372 1.4 1.15 1.446 1.974.047.823-.39 1.642-1.203 2.097l-.002.001-8.845 4.964-.001.001c-1.231.688-2.784.269-3.465-.834-.652-1.058-.313-2.451.879-3.118l1.327-.742Zm1.993 6.002c-1.905 1.066-4.356.46-5.475-1.355-1.057-1.713-.548-3.89 1.117-5.025a4.14 4.14 0 01.305-.189l1.327-.742-.942-.404a4.055 4.055 0 01-.709-.391c-.963-.666-1.578-1.718-1.644-2.877-.08-1.422.679-2.77 1.968-3.49l8.847-4.966c1.905-1.066 4.356-.46 5.475 1.355 1.057 1.713.548 3.89-1.117 5.025a4.074 4.074 0 01-.305.19l-1.327.742.942.403c.253.109.49.24.709.392.963.666 1.578 1.717 1.644 2.876.08 1.423-.679 2.77-1.968 3.491l-8.847 4.965ZM10 14.567a.25.25 0 00.374.217l4.45-2.567a.25.25 0 000-.433l-4.45-2.567a.25.25 0 00-.374.216v5.134Z" fill-rule="evenodd"></path></svg></div>
        <div className="subscriptions"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" style={{ pointerEvents: "none", display: "inherit", width: "24px", height: "24px" }}><path clip-rule="evenodd" d="M4 4.5A1.5 1.5 0 015.5 3h13A1.5 1.5 0 0120 4.5H4Zm16.5 3h-17v11h17v-11ZM3.5 6A1.5 1.5 0 002 7.5v11A1.5 1.5 0 003.5 20h17a1.5 1.5 0 001.5-1.5v-11A1.5 1.5 0 0020.5 6h-17Zm7.257 4.454a.5.5 0 00-.757.43v4.233a.5.5 0 00.757.429L15 13l-4.243-2.546Z" fill-rule="evenodd"></path></svg></div>
        <div className="profile-svg"><img src={logo} alt="profile" className="w-[24px] h-[24px] rounded-[50%]"></img></div>
      </div>
    </div>
    }
    />
  </Routes>
  </BrowserRouter>
  )
}
export default App;
