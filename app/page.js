import Image from 'next/image'
import Link from 'next/link'

const API_KEY = process.env.TMDB_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

async function getPopularMovies() {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`, {
    next: { revalidate: 3600 }
  })
  const data = await res.json()
  return data.results
}

export default async function Home() {
  const movies = await getPopularMovies()

  return (
    <main>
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