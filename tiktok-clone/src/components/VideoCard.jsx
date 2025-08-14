import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { likeVideo, dislikeVideo } from "../features/video/videoSlice";

export default function VideoCard({ video }) {
  const dispatch = useDispatch();
  const videoRef = useRef();

  return (
    <div className="videoCard">
      <video 
        ref={videoRef}
        src={video.url} 
        loop 
        autoPlay 
        muted
      />
      <div className="videoActions">
        <button onClick={() => dispatch(likeVideo(video.id))}>👍 {video.likes}</button>
        <button onClick={() => dispatch(dislikeVideo(video.id))}>👎 {video.dislikes}</button>
      </div>
      <p className="videoCaption">{video.description}</p>
    </div>
  );
}
