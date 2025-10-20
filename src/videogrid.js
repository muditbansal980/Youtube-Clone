import React, { useEffect, useState, useRef} from "react";
import { API_KEY, BASE_URL } from "./config";
import logo from "./no-profile-picture-icon.svg";
// import { BrowserRouter, Router, Routes, Route, Link } from 'react-router-dom';
import {useNavigate} from "react-router-dom"
export default function VideoGrid({setSelectedVideoId}) {
    const navigate=useNavigate();
    const [videos, setVideos] = useState([]);
    const [loadMore, setLoadMore] = useState(false);
    // const [selectedVideoId, setSelectedVideoId] = useState(null);
    // let isInitialPageLoaded = React.useRef(false);
    let isInitialPageLoaded = useRef(false);

    const [paginationMeta, setPaginationMeta] = useState({
        pageSize: 50,
        nextPageToken: null,
        totalVideos: 0
    })

    useEffect(() => {
        if (isInitialPageLoaded.current && !loadMore) {
            return;
        }

        let path = `${BASE_URL}/videos?part=snippet&chart=mostPopular&maxResults=${paginationMeta.pageSize}&regionCode=IN&key=${API_KEY}`;
        if (paginationMeta.nextPageToken) {
            path += `&pageToken=${paginationMeta.nextPageToken}`;
        }

        fetch(path)
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setPaginationMeta({
                    ...paginationMeta,
                    nextPageToken: data.nextPageToken,
                    totalVideos: data.pageInfo.totalResults,
                })
                setVideos((prevVideos) => {
                    return [...prevVideos, ...data.items]
                });
                setLoadMore(false);
                isInitialPageLoaded.current = true;
            })
            .catch((err) => console.error("Error fetching videos:", err));
    }, [loadMore]);
    return (
        <div className={`video-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-[16px]`}>
            {videos.map((video) => {
                const vid = video.id?.videoId || (typeof video.id === "string" ? video.id : video.id?.videoId || video.id);
                return (
                    <div key={vid} className="video-card hover:cursor-pointer" onClick={() => navigate(`/watch/${vid}`)}>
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
            })}

            {paginationMeta.nextPageToken && (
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
        </div>
    );
}