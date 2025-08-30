import CardSong from "./CardSong"

const CardList = ({ songs, onDelete, onLike, loading, showLikeButton, showDeleteButton }) => {
    return (
        <>
            {songs.map((song) =>
                <CardSong 
                    key={song.trackId} 
                    song={song} 
                    onLike={onLike}
                    onDelete={onDelete}
                    loading={loading}
                    showLikeButton={showLikeButton}
                    showDeleteButton={showDeleteButton}
                />
            )}
        </>
    )
}

export default CardList