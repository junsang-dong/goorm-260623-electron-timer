module.exports = {
  appId: 'com.nextplatform.analogdesk',
  productName: 'AnalogDesk',
  directories: {
    output: 'release',
  },
  files: [
    'dist/**/*',
    'electron/**/*',
    'node_modules/**/*',
    'package.json',
  ],
  mac: {
    category: 'public.app-category.utilities',
    target: [{ target: 'dmg', arch: ['arm64', 'x64'] }],
    darkModeSupport: true,
  },
  dmg: {
    title: 'AnalogDesk',
    window: { width: 540, height: 380 },
  },
}
