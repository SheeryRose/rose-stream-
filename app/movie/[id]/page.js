import Image from 'next/image'
import Link from 'next/link'

const API_KEY = process.env.TMDB_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

async function getMovie(id) {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`, {
    next: { revalidate: 3600 }
  })
  return res.json()
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const movie = await getMovie(id)
  return {
    title: `${movie.title} | Rose Stream`,
    description: movie.overview
  }
}

export default async function MoviePage({ params }) {
  const { id } = await params
  const movie = await getMovie(id)
  
  // rest of the code stays the same


  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null

  const year = movie.release_date?.split('-')[0] || 'N/A'

  return (
    <main className="movie-detail">
      <Link href="/" className="back-btn">← Back</Link>
      <div className="detail-content">
        {poster && (
          <Image
            src={poster}
            alt={movie.title}
            width={300}
            height={450}
            className="detail-poster"
          />
        )}
        <div className="detail-info">
          <h2>{movie.title}</h2>
          <p className="detail-year">{year} • ⭐ {movie.vote_average?.toFixed(1)}</p>
          <p className="detail-overview">{movie.overview}</p>
          <p><strong>Genres:</strong> {movie.genres?.map(g => g.name).join(', ')}</p>
          <p><strong>Runtime:</strong> {movie.runtime} mins</p>
        </div>
      </div>
    </main>
  )
}