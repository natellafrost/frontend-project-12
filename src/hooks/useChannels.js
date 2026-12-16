import { useQuery } from '@tanstack/react-query'

import { getChannels } from '../api/index.js'
import useAuthStore from '../store/auth.js'

const useChannels = () => {
  const token = useAuthStore((state) => state.token)

  return useQuery({
    queryKey: ['channels'],
    queryFn: () => getChannels(token),
    enabled: Boolean(token),
  })
}

export default useChannels
