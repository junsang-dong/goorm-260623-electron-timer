const Store = require('electron-store')

const store = new Store({
  defaults: {
    alwaysOnTop: false,
    theme: 'dark',
  },
})

module.exports = store
