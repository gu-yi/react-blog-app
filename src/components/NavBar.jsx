import { useDarkMode } from '../hooks/useDarkMode'
import "../App.css";

function NavBar() {
    const { isDark, toggleDark } = useDarkMode();
    return (
      <header className="navbar">
        <h1 className="logo">测试博客</h1>
        <nav>
          <a href="/">首页</a>
          <a href="#">关于</a>
        </nav>
        <button className="theme-btn" onClick={toggleDark}>
          {isDark ? '白天模式' : '夜晚模式'}
        </button>
      </header>
    );
  }


export default NavBar;
