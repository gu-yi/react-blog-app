
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'



// 文件路径：src/App.jsx
import './App.css'

function App() {
  


  return (
    <div className="app">
      {/* 顶部导航栏 */}
      <NavBar />

      {/* 主内容区 */}
      <main className="container">
      <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 博客. Powered by React.</p>
      </footer>
    </div>
  )
}

export default App