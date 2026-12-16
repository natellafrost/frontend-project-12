import { useQuery } from '@tanstack/react-query'

import { getMessages } from '../api/index.js'
import useAuthStore from '../store/auth.js'

const useMessages = () => {
  const token = useAuthStore((state) => state.token)

  return useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(token),
    enabled: Boolean(token),
  })
}

export default useMessages
