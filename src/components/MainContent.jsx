import Counter from "./counter/counter"
import CrudUI from "./crud/crudui"
function MainContent() {

  return (
    <main id="home" className="main-content">
      {/* <section className="container py-5"> */}
        <CrudUI />
      {/* </section> */}

      {/* <section className="container py-5"> */}
        <Counter />
      {/* </section> */}
    </main>
  )
}

export default MainContent
