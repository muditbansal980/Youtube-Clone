// import React from "react";
// import { useParams } from "react-router-dom";
// export default function VideoPage(){
//     const {id} = useParams();
//     return(
//         <div style={{height:"100vh", background:"#000", color:"#fff",padding:20}}>
            
//         </div>
//     )

// }
// ...existing code...
import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
export default function VideoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const pollRef = useRef(null);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    // load API once
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }

    const onApiReady = () => {
      if (!containerRef.current) return;
      if (!playerRef.current) {
        playerRef.current = new window.YT.Player(containerRef.current, {
          height: "100%",
          width: "100%",
          videoId: id || "",
          playerVars: {
            autoplay: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            cc_load_policy: 1,
            fs: 1,
          },
          events: {
            onReady: (e) => {
              setReady(true);
              setPlaybackRate(e.target.getPlaybackRate?.() || 1);
              setDuration(e.target.getDuration?.() || 0);
            },
            onStateChange: (e) => {
              const s = e.data;
              setPlaying(s === window.YT.PlayerState.PLAYING);
              if (s === window.YT.PlayerState.PLAYING) startPoll();
              else stopPoll();
            },
            onError: (e) => {
              console.error("YT Player error", e);
            },
          },
        });
      }
    };

    if (window.YT && window.YT.Player) onApiReady();
    else window.onYouTubeIframeAPIReady = onApiReady;

    return () => {
      stopPoll();
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
    // init only once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // load/cue new video when id changes
  useEffect(() => {
    if (!id) return;
    if (playerRef.current && playerRef.current.loadVideoById) {
      try {
        playerRef.current.loadVideoById(id);
      } catch {
        playerRef.current.cueVideoById(id);
      }
      setCurrent(0);
      setDuration(0);
    }
  }, [id]);

  function startPoll() {
    stopPoll();
    pollRef.current = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        const t = playerRef.current.getCurrentTime();
        const d = playerRef.current.getDuration?.() || 0;
        setCurrent(t);
        setDuration(d);
      }
    }, 500);
  }
  function stopPoll() {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }

  // control helpers
  const play = () => playerRef.current?.playVideo();
  const pause = () => playerRef.current?.pauseVideo();
  const stop = () => playerRef.current?.stopVideo();
  const mute = () => playerRef.current?.mute();
  const unmute = () => playerRef.current?.unMute();
  const seek = (sec) => {
    if (playerRef.current?.seekTo) playerRef.current.seekTo(sec, true);
  };
  const setRate = (rate) => {
    if (playerRef.current && playerRef.current.setPlaybackRate) {
      playerRef.current.setPlaybackRate(rate);
      setPlaybackRate(rate);
    }
  };
  const toggleCaptions = (lang = "en") => {
    try {
      // best-effort; may not work for all videos
      playerRef.current?.setOption?.("captions", "track", { languageCode: lang });
    } catch (e) {
      console.warn("toggle captions not supported by this player/video", e);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", padding: 16 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 12, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <div>
            <button onClick={() => navigate(-1)} style={{ marginRight: 8 }}>Back</button>
            <button onClick={play} disabled={!ready} style={{ marginRight: 6 }}>Play</button>
            <button onClick={pause} disabled={!ready} style={{ marginRight: 6 }}>Pause</button>
            {/* <button onClick={stop} disabled={!ready} style={{ marginRight: 6 }}>Stop</button> */}
            <button onClick={() => seek(Math.max(0, current - 10))} disabled={!ready} style={{ marginRight: 6 }}>-10s</button>
            <button onClick={() => seek(current + 10)} disabled={!ready} style={{ marginRight: 6 }}>+10s</button>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ fontSize: 13 }}>Rate</label>
            <select value={playbackRate} onChange={(e) => setRate(Number(e.target.value))} disabled={!ready} style={{backgroundColor:"#222", color:"#fff", border:"1px solid #555", padding:"4px"}}>
              <option className="bg-yellow" value={0.25}>0.25</option>
              <option className="bg-yellow" value={0.5}>0.5</option>
              <option className="bg-yellow" value={0.75}>0.75</option>
              <option className="bg-yellow" value={1}>1</option>
              <option className="bg-yellow" value={1.25}>1.25</option>
              <option className="bg-yellow" value={1.5}>1.5</option>
              <option value={2}>2</option>
            </select>
            <button onClick={() => (playerRef.current?.isMuted?.() ? unmute() : mute())} disabled={!ready}>
              {playerRef.current?.isMuted?.() ? "Unmute" : "Mute"}
            </button>
            <button onClick={() => toggleCaptions("en")} disabled={!ready}>CC</button>
          </div>
        </div>

        <div style={{ position: "relative", paddingTop: "56.25%", background: "#111" }}>
          <div ref={containerRef} style={{ position: "absolute", inset: 0 }} />
        </div>

        <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <strong style={{ color: "#fff" }}>Video ID:</strong> <span style={{ color: "#aaa" }}>{id}</span>
          </div>
          <div style={{ color: "#ddd" }}>
            <span>{formatTime(current)} / {formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// small helper
function formatTime(sec) {
  if (!sec || isNaN(sec)) return "0:00";
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  const m = Math.floor(sec / 60);
  return `${m}:${s}`;
}
// ...existing code...