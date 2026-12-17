import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="main">
      <h1>Home Page</h1>
      <p>Hello! This is my home page for React routing homework.</p>
      <Link to="/about" className="btn">Go to About</Link>
    </div>
  )
}

export default Home
