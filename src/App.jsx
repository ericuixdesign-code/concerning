import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import BuyTicket from './pages/BuyTicket'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import TicketQR from './pages/TicketQR'
import MyTickets from './pages/MyTickets'
import Explore from './pages/Explore'
import Search from './pages/Search'
import ArtistDetail from './pages/ArtistDetail'
import Auth from './pages/Auth'
import Settings from './pages/Settings'
import Help from './pages/Help'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy/:id" element={<BuyTicket />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/ticket/:id" element={<TicketQR />} />
        <Route path="/my-tickets" element={<MyTickets />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/search" element={<Search />} />
        <Route path="/artist/:id" element={<ArtistDetail />} />
        <Route path="/signin" element={<Auth mode="signin" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
