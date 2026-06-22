import  { useState ,useMemo } from 'react' // 导入 React 的 useState 和 useMemo 钩子
// 文件路径：src/App.jsx
import './App.css'

function App() {
   const [articles] = useState( [
    {
      id: 1, title: 'React 入门完全指南',
      summary: '从零开始学习 React Hooks，涵盖 useState、useEffect 等核心概念。',
      date: '2026-05-10', category: 'React', cover: '/images/1.png'
    },
    {
      id: 2, title: 'JavaScript 异步编程详解',
      summary: '一文搞懂 Promise、async/await、事件循环与微任务队列。',
      date: '2026-05-08', category: 'JavaScript', cover: '/images/2.png'
    },
    {
      id: 3, title: 'CSS Grid 布局实战',
      summary: '用 CSS Grid 轻松实现复杂的响应式布局。',
      date: '2026-05-05', category: 'CSS', cover: '/images/3.png'
    }
  ])
const [activeCategory, setActiveCategory]=useState('全部')


//提取所有分类
const categories = useMemo(()=>{
  const cats=articles.map(a => a.category)
  return ['全部',...new Set(cats)] 

},[articles])
 
//过滤文章
const filteredArticles = useMemo(()=>{
  if(activeCategory==='全部'){
    return articles
  }else{
    return articles.filter(a => a.category === activeCategory)
  }
},[activeCategory,articles])

//筛选文章




  return (
    <div className="app">
      {/* 顶部导航栏 */}
      <header className="navbar">
        <h1 className="logo">RUNOOB Blog</h1>
        <nav>
          <a href="/">首页</a>
          <a href="#">关于</a>
        </nav>
      </header>

      {/* 主内容区 */}
      <main className="container">
         <h2 className="section-title">最新文章</h2>
         {/* 分类筛选按钮组 */}
        <div className="category-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={activeCategory === cat ? 'active' : ''}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="result-info">共 {filteredArticles.length} 篇</p>
     {
      articles.length==0?(<p className="empty-tip">该分类下暂无文章！</p>):(
        <div className="articles">
            {
              filteredArticles.map(article => (
                <div key={article.id} className="article-card"> 
                <img src={article.cover} alt={article.title} className="card-cover" />
          
                 <div className="card-content">
                  <span className="card-category">{article.category}</span>
                  <h3 className="card-title">{article.title}</h3>
                  <p className="card-summary">{article.summary}</p>
                  <span className="card-date">{article.date}</span>
                </div>
                </div>
              ))
            }
        </div>
      )
     }
      </main>

      <footer className="footer">
        <p>© 2024 RUNOOB Blog. Powered by React.</p>
      </footer>
    </div>
  )
}

export default App