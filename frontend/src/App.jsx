import { Toaster } from "react-hot-toast"
import User from "./components/User"

const App = () => {
  return (
    <div>
      <User />
      <Toaster position="top-center" />
    </div>
  )
}

export default App