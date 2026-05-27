import { useEffect, useState } from 'react'

function ApiFetcher() {
  const [articles, setArticles] = useState([])
  const [error, setError] = useState(null)

  const apiKey = '30243be05f9c45898e583fc18f9a80cc'
  const url = `https://newsapi.org/v2/everything?q=tesla&from=2026-04-27&sortBy=publishedAt&apiKey=${apiKey}`

  useEffect(() => {
    fetch(url)
      .then((response) => {
        return response.json()
      })
      .then((data) => {
        setArticles(data.articles || [])
      })
      .catch((err) => {
        setError(err.message)
      })
  }, [url])


  return (
    <div>
      <h1>Tesla News</h1>
      <div>
        {articles.map((article, index) => (
          <article key={index}>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <p>
              <strong>Source:</strong> {article.source?.name || 'Unknown'}
              {' • '}
              <strong>Published:</strong> {new Date(article.publishedAt).toLocaleString()}
            </p>
            <a href={article.url} target="_blank" rel="noreferrer">
              Read full story
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}

export default ApiFetcher