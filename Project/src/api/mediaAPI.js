import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const TENOR_KEY = import.meta.env.VITE_TENOR_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;

export async function fetchPhotos(query, page = 1, per_page = 20) {
  const response = await axios.get("https://api.unsplash.com/search/photos", {
    params: { query, page, per_page },
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
  });
  return response.data;
}

export async function fetchVideos(query, page = 1, per_page = 15) {
  const response = await axios.get("https://api.pexels.com/v1/videos/search", {
    params: {
      query,
      page,
      per_page,
    },
    headers: {
      Authorization: `Client-ID ${PEXELS_KEY}`,
    },
  });
  return response.data;
}

export async function fetchGIFs(query, page = 1, per_page = 15) {
  const response = await axios.get("https://tenor.googleapis.com/v2/search", {
    params: {
      query,
      page,
      per_page,
    },
    headers: {
      Authorization: `Client-ID ${TENOR_KEY}`,
    },
  });
  return response;
}
