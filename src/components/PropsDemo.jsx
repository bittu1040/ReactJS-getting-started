function PropsDemo({ name, message }) {
  return (
    <section className="container py-4">
      <h2 className="h4">Parent-to-child props</h2>
      <div className="card">
        <div className="card-body">
          <h3 className="card-title">{name}</h3>
          <p className="card-text">{message}</p>
        </div>
      </div>
    </section>
  )
}

export default PropsDemo
