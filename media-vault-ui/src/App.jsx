import { UploadPost } from "./features/UploadPost"
import { Feed } from './features/Feed'
import './App.css'
import { useState } from "react"

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  return (
    <div className="app-container">
      <header>
        <h1>MediaVault</h1>
      </header>

      <main>
        <UploadPost onUploadSuccess={() => setRefreshTrigger(refreshTrigger + 1)} />
        <hr />
        <Feed refreshTrigger={refreshTrigger} />
      </main>
    </div>
  )
}

export default App