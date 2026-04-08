const API_KEY = '686f627f'   // Replace with real key
const BASE_URL = 'https://www.omdbapi.com/'

export const searchMovie = async (title) => {
  const url = `${BASE_URL}?t=${encodeURIComponent(title)}&apikey=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network response was not ok')
  return res.json()
}