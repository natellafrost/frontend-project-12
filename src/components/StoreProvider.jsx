import { AuthStoreContext } from '../store/auth.js'
import { UiStoreContext } from '../store/ui.js'

const StoreProvider = ({ authStore, uiStore, children }) => (
  <AuthStoreContext.Provider value={authStore}>
    <UiStoreContext.Provider value={uiStore}>
      {children}
    </UiStoreContext.Provider>
  </AuthStoreContext.Provider>
)

export default StoreProvider
