import "../css/Favourites.css"
import { useMovieContext } from "../contexts/Moviecontext"
import Moviecard from "../components/Moviecard"
function Favourites(){
    const {favorites} = useMovieContext()
    if(favorites){
        return(
        <div className="favorites">
        <div className="movies-grid">
          {favorites.map((movie) => (
            <Moviecard movie={movie} key={movie.id} />
          ))}
        </div>
        </div>
        )
    }

    return <div className="favorites-empty">
        <h2>No Favourite Movie yet</h2>
        <p>Start Adding movies to your favourites</p>
    </div>
}
export default Favourites