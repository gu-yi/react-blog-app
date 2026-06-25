import { useState, useEffect, useMemo } from "react";

export function usePosts() {
  const [articles, setArticles] = useState([]); // 文章数据
  const [isLoading, setIsLoading] = useState(true); // 加载状态
  const [error, setError] = useState(null); // 错误信息
  const [activeCategory, setActiveCategory] = useState("全部");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    let cancelled = false; // 防止组件卸载后 setState 的标记
    async function fetchPosts() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch("/posts.json");
        const data = await response.json();
        if (!cancelled) {
          setArticles(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }
    fetchPosts(); // 每次组件挂载时都会执行一次 fetchPosts
    return () => {
      cancelled = true; // 组件卸载时设置为 true，防止 setState 的标记
    };
  }, []);

  const categories = useMemo(() => {
    return ["全部", ...new Set(articles.map((a) => a.category))];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    let result = articles;
    if (activeCategory !== "全部") {
      result = articles.filter((a) => a.category === activeCategory);
    }
    // 再按关键词过滤
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(kw) ||
          a.summary.toLowerCase().includes(kw),
      );
    }
    return result;
  }, [articles, activeCategory, keyword]);
  // 根据 ID 查找文章
  function getArticleById(id) {
    return articles.find((a) => a.id === Number(id));
  }

  // 重新加载
  function refetch() {
    // 触发 useEffect 的另一种方式：用 key 或增强 state
    window.location.reload();
  }

  return {
    articles,
    isLoading,
    error,
    activeCategory,
    setActiveCategory,
    keyword,
    setKeyword,
    categories,
    filteredArticles,
    getArticleById,
    refetch,
  };
}
