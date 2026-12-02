import { Link } from 'react-router-dom'
import { navState } from './navigation.js'

export function AppLink(props) {
  return <Link {...props} state={navState} />
}
