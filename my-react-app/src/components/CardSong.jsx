const CardSong = ({
    song, 
    onDelete, 
    onLike, 
    loading, 
    showLikeButton, 
    showDeleteButton
}) => {
    return (
        <div>
            <img src={song.artworkUrl100} alt={song.trackName} />
            <p>{song.trackName}</p>
            <p>{song.artistName}</p>
            
            {!loading && showLikeButton && (
                <button 
                    onClick={() => onLike(song.trackId)}
                >
                    Like
                </button>
            )}
            
            {showDeleteButton && (
                <button 
                    onClick={() => onDelete(song.trackId)}
                >
                    Delete
                </button>
            )}
        </div>
    )
}

export default CardSong;