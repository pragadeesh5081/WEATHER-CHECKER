import Search from './Search.jsx'

// Home reuses the Search page, so the fetch code is written only once
function Home() {
  return <Search title="Weather Checker" defaultCity="Erode" />
}

export default Home
