import React from "react";
import { useSelector } from "react-redux";
import VideoCard from "../components/VideoCard";
import "../index.css"; // Import global CSS

export default function Feed() {
  const videos = useSelector(state => state.videos);

  return (
    <div className="feed">
      {videos.map(video => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
