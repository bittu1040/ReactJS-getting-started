import { useContext } from 'react'
import { UserContext } from '../context/UserContext'

function Navigation() {
  const { username } = useContext(UserContext)

  return (
    <div className="collapse navbar-collapse" id="main-navigation">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#home">
            Home
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#about">
            About
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#services">
            Services
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </li>
      </ul>
      <span className="navbar-text text-white ms-lg-3">
        Welcome, {username}
      </span>
    </div>
  )
}

export default Navigation
