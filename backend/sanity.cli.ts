import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 's7bpmat5',
    dataset: 'production',
  },
  deployment: {
    appId: 'nlgm08i21vnlqr60nspoz6sg',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  },
})
