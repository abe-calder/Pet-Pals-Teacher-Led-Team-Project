import { Link } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import { IfAuthenticated, IfNotAuthenticated } from './Authenticated.tsx'

function Nav() {
  const { logout, loginWithRedirect, user } = useAuth0()
  // const { data: userData } = useUser()

  const handleSignOut = () => {
    logout()
  }

  const handleSignIn = () => {
    loginWithRedirect({
      authorizationParams: {
        redirectUri: `${window.location.origin}`,
      },
    })
  }
  return (
    <nav className="flex gap-4 p-4">
      <IfAuthenticated>
        <button onClick={handleSignOut}>Sign out</button>
        {user && <p>Welcome! Signed in as: {user?.nickname}</p>}
      </IfAuthenticated>
      <IfNotAuthenticated>
        <button onClick={handleSignIn}>Sign in</button>
      </IfNotAuthenticated>
    </nav>
  )
}

export default Nav
