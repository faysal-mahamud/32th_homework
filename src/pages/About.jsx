import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="main">
      <h1>About Page</h1>
      <p>This is the about page. Here I am practicing page routing in React.</p>
      <Link to="/services" className="btn">See Services</Link>
    </div>
  )
}

export default About
