import { createSlice } from "@reduxjs/toolkit";
import { videos } from "../../data/videos";

const videoSlice = createSlice({
  name: "video",
  initialState: videos,
  reducers: {
    likeVideo: (state, action) => {
      const video = state.find(v => v.id === action.payload);
      if (video) video.likes += 1;
    },
    dislikeVideo: (state, action) => {
      const video = state.find(v => v.id === action.payload);
      if (video) video.dislikes += 1;
    }
  }
});

export const { likeVideo, dislikeVideo } = videoSlice.actions;
export default videoSlice.reducer;
