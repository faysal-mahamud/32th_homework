function Contact() {
  return (
    <div className="main">
      <h1>Contact Page</h1>
      <p>Send a message below.</p>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea placeholder="Your message" required></textarea>
        <button type="submit" className="btn">Submit</button>
      </form>
    </div>
  )
}

export default Contact
