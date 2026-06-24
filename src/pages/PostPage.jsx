// 文件路径：src/pages/PostPage.jsx
import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";

// 文章数据（后续章节会从外部加载）
const articles = [
  {
    id: 1,
    title: "React 入门完全指南",
    summary: "从零开始学习 React Hooks，涵盖 useState、useEffect 等核心概念。",
    date: "2026-05-10",
    category: "React",
    cover: "/images/1.png",
  },
  {
    id: 2,
    title: "JavaScript 异步编程详解",
    summary: "一文搞懂 Promise、async/await、事件循环与微任务队列。",
    date: "2026-05-08",
    category: "JavaScript",
    cover: "/images/2.png",
  },
  {
    id: 3,
    title: "CSS Grid 布局实战",
    summary: "用 CSS Grid 轻松实现复杂的响应式布局。",
    date: "2026-05-05",
    category: "CSS",
    cover: "/images/3.png",
  },
];

function PostPage() {
  const { id } = useParams();

  // 根据 ID 查找文章
  const article = useMemo(() => {
    return articles.find((a) => a.id === Number(id));
  }, [id]);

  // 文章不存在
  if (!article) {
    return (
      <div className="not-found">
        <h2>文章不存在</h2>
        <p>找不到 ID 为 {id} 的文章</p>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  // 文章存在
  return (
    <article className="post-view">
      <span className="category-tag">{article.category}</span>
      <h1>{article.title}</h1>
      <time>{article.date}</time>
      <img src={article.cover} className="card-cover" />
      {/* dangerouslySetInnerHTML 等价于 Vue 的 v-html，注意 XSS 风险 */}
      <div
        className="content"
        dangerouslySetInnerHTML={{ __html: article.summary }}
      />
      <Link to="/" className="back-link">
        ← 返回首页
      </Link>
    </article>
  );
}

export default PostPage;
