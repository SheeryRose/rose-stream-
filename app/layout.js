import './globals.css'

export const metadata = {
  title: 'Rose Stream',
  description: 'Discover popular movies with Rose Stream'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Rose Stream 🎬</h1>
        </header>
        {children}
      </body>
    </html>
  )
}