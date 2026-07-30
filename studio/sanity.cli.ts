import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'i3ty8qoa',
    dataset: 'production'
  },
  deployment: {
    autoUpdates: true,
  }
})
