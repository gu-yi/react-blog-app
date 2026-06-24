// 文件路径：src/pages/HomePage.jsx
import { useState,useEffect, useMemo } from 'react'
import BlogCard from '../components/BlogCard'
import CategoryFilter from '../components/CategoryFilter'

function HomePage() {

 const [articles, setArticles] = useState([])   // 文章数据
  const [isLoading, setIsLoading] = useState(true) // 加载状态
  const [error, setError] = useState(null)        // 错误信息
  const [activeCategory, setActiveCategory] = useState('全部')
  const [keyword, setKeyword]=useState('')
  

  useEffect(() => {
     let cancelled = false  // 防止组件卸载后 setState 的标记
     async function fetchPosts() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch('posts.json')
        const data = await response.json()
        if (!cancelled) {
          setArticles(data)
        }
       
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
        
      }
     
     }
      fetchPosts()  // 每次组件挂载时都会执行一次 fetchPosts
      return () => {
      cancelled = true  // 组件卸载时设置为 true，防止 setState 的标记
      }
  }, [])






  const categories = useMemo(() => {
    return ['全部', ...new Set(articles.map(a => a.category))]
  }, [articles])

  const filteredArticles = useMemo(() => {
    let result = articles
    if (activeCategory !== '全部'){
     result = articles.filter(a => a.category === activeCategory)
    }
     // 再按关键词过滤
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase()
      result = result.filter(a =>
        a.title.toLowerCase().includes(kw) ||
        a.summary.toLowerCase().includes(kw)
      )
    }
    return result
  }, [articles, activeCategory, keyword])

function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    // 设置定时器：delay ms 后更新 debouncedValue
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // 清理函数：如果 value 在 delay 内又变了，清除上一个定时器
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
  return (
    <div>
      <h2 className="section-title">最新文章</h2>
      {/* 搜索框 */}
      <div className="search-bar">
        <input
          type="text"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="搜索文章标题或摘要..."
          className="search-input"
        />
        {keyword && (
          <span className="clear-btn" onClick={() => setKeyword('')}>✕</span>
        )}
      </div>
       {/* 加载中 */}
      {isLoading && <p className="status-msg">加载中，请稍候...</p>}
      {error && (
        <div className="status-msg error">
          <p>加载失败：{error}</p>
          <button onClick={() => window.location.reload()}>重试</button>
        </div>
      )} 
       {!isLoading && !error && (
        <>    
       <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <p className="result-info">共 {filteredArticles.length} 篇
         {keyword && `，搜索「${keyword}」`}
      </p>
      {filteredArticles.length === 0 ? (
        <p className="empty-tip">没有找到匹配的文章</p>
      ) : (
        <div className="article-grid">
          {filteredArticles.map(article => (
            <BlogCard key={article.id} {...article} />
          ))}
        </div>
      )}
      </>
      )}
    </div>
  )
}

export default HomePage