import { useNavigate } from 'react-router-dom'

export const navState = { fromZooh: true }

export function useFlowNavigation() {
  const navigate = useNavigate()
  return (to) => navigate(to, { state: navState })
}
