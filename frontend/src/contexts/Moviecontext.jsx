//state manager
import { createContext,useState,useContext,useEffect } from "react";
const Moviecontext = createContext()
export const useMovieContext = ()=> useContext(Moviecontext)
export const MovieProvider = ({children})=>{
    const[favorites,setFavorites] = useState([])
    useEffect(()=>{
        const storedfavs = localStorage.getItem("favorites")
        if(storedfavs)setFavorites(JSON.parse(storedfavs))
    
    },[])
    useEffect(()=>{
        localStorage.setItem('favourites',JSON.stringify(favorites))
    },[favorites])
    const addToFavorites = (movie)=>{
        setFavorites(prev =>[...prev,movie])
    }
    const removeFavorites = (movieId)=>{
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }
    const isFavorite = (movieId)=>{
        return favorites.some(movie => movie.id === movieId)
    }
    const value = {
         favorites,
         addToFavorites,
         removeFavorites,
         isFavorite
    }
    return <Moviecontext.Provider value = {value}>
        {children}
    </Moviecontext.Provider>
}