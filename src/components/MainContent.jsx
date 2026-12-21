import Counter from "./counter/counter"
import CrudUI from "./crud/crudui"
import PropsDemo from "./PropsDemo"

function MainContent() {

  return (
    <main id="home" className="main-content">
      <PropsDemo
        name="React Learner"
        message="This message was passed from MainContent using props."
      />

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
