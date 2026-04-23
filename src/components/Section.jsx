export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section-block">
      <div className="container">
        <div className="section-heading">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        {children}
      </div>
    </section>
  )
}
