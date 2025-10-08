import Home from "./pages/Home"
import SpotDetail from "./pages/SpotDetail"
import { Route, Routes } from "react-router"
const App = () => {
  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Home />} />
        <Route path="/spots/:id" element={<SpotDetail />} />
      </Routes>
    </div>
  )
}

export default App
