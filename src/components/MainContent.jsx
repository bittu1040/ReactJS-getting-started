import { useContext } from 'react'
import Counter from "./counter/counter"
import CrudUI from "./crud/crudui"
import PropsDemo from "./PropsDemo"
import { UserContext } from '../context/UserContext'

function MainContent() {
  const { username, setUsername } = useContext(UserContext)

  return (
    <main id="home" className="main-content">
      <section className="container pt-4">
        <div className="card">
          <div className="card-body">
            <label htmlFor="username" className="form-label">
              Username (shared with the navigation)
            </label>
            <input
              id="username"
              className="form-control"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
        </div>
      </section>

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
