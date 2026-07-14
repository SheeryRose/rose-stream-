import Image from 'next/image'
import Link from 'next/link'

const API_KEY = process.env.TMDB_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

async function searchMovies(query) {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    { cache: 'no-store' }
  )
  const data = await res.json()
  return data.results || []
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams
  const query = params.q || ''
  const movies = await searchMovies(query)

  return (
    <main>
      <p className="search-label">Results for: <strong>{query}</strong></p>
      <div className="movie-grid">
        {movies.map(movie => {
          const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
            : null
          const year = movie.release_date?.split('-')[0] || 'N/A'

          return (
            <Link href={`/movie/${movie.id}`} key={movie.id} className="movie-card">
              {poster && (
                <Image
                  src={poster}
                  alt={movie.title}
                  width={300}
                  height={450}
                  style={{ width: '100%', height: 'auto' }}
                  loading="lazy"
                />
              )}
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <div className="movie-meta">
                  <span>{year}</span>
                  <span>⭐ {movie.vote_average?.toFixed(1)}</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}