import {Link} from 'react-router-dom'
import '../app.css'

function BlogCard({id, cover, title, category, summary, date }) {
     return (
            <Link to={`/post/${id}`}  className="article-card"> 
                <img src={cover} alt={title} className="card-cover" />
                 <div className="card-content">
                  <span className="card-category">{category}</span>
                  <h3 className="card-title">{title}</h3>
                  <p className="card-summary">{summary}</p>
                  <span className="card-date">{date}</span>
                </div>
              </Link>
  )
}
export default BlogCard