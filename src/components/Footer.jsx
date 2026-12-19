function Footer() {
  return (
    <footer className="bg-light border-top py-3">
      <div className="container text-center">
        <small className="text-secondary">
          &copy; {new Date().getFullYear()} My React App
        </small>
      </div>
    </footer>
  )
}

export default Footer
