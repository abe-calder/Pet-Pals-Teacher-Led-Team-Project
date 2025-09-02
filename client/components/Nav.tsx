import { Link } from 'react-router-dom'

function Nav() {
  return (
    <nav className="flex gap-4 p-4">
      <Link to="/">Home</Link>
      <Link to="/random">Random</Link>
      <Link to="/gallery">Gallery</Link>
      <Link to="/add-pet">Add Pet</Link>
      <Link to="/owners/owner1">Example Owner</Link>
    </nav>
  )
}

export default Nav
