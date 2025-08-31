import { useEffect, useState } from 'react'
import CardList from './components/CardList'
import './App.css'

function App() {
  const [songs, setSongs] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [likedSongs, setLikedSongs] = useState([])

  const filteredSongs = songs.filter((song) => 
    song.trackName.toLowerCase().includes(search.toLowerCase())
  )
  
  const handleLike = (trackId) => {
    const likedSong = songs.find((song) => song.trackId === trackId)
    if (!likedSongs.some(song => song.trackId === trackId)) {
      setLikedSongs([...likedSongs, likedSong])
    }
  }

  const handleDeleteFromLiked = (trackId) => {
    const updatedLikedSongs = likedSongs.filter((song) => song.trackId !== trackId)
    setLikedSongs(updatedLikedSongs)
  }

  useEffect(() => {
    const getSongs = async () => {
      try {
        const data = await fetch(`https://itunes.apple.com/search?term=${search}&entity=song&limit=12`)
          .then((res) => res.json())
        setSongs(data.results)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }
    getSongs()
  }, [search])

  if (error) return <p>Hay un error: {error}</p>
  if (loading) return <p>Cargando...</p>

  return (
    <>
      <input
        type="text" 
        placeholder='Search for a song'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <div>
        <h2>All Songs</h2>
        <CardList 
          songs={filteredSongs} 
          onLike={handleLike} 
          loading={loading}
          showLikeButton={true}
          showDeleteButton={false}
        />
      </div>

      <div>
        <h2>Liked Songs</h2>
        <CardList 
          songs={likedSongs} 
          onDelete={handleDeleteFromLiked} 
          loading={loading}
          showLikeButton={false}
          showDeleteButton={true}
        />
      </div>
    </>
  )
}

export default App