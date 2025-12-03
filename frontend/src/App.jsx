import './css/App.css'
import Favourites from './Pages/Favourites'
import Home from './Pages/Home'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import { MovieProvider } from './contexts/Moviecontext'
function App() {
  return (
    <MovieProvider>
    <Navbar />
    <main className='main-content'>
    <Routes>
    <Route path='/' element = {<Home />} />
    <Route path='/Favourites' element = {<Favourites />} />
    </Routes>
    </main>
    </MovieProvider>
  ) 
}



export default App
