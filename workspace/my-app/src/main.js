import { assetUrl } from 'my-lib'

document.getElementById('app').textContent = `Asset URL: ${assetUrl}`

// Fetch the asset to trigger the fs.allow error
fetch(assetUrl).then(r => r.text()).then(t => {
  document.getElementById('app').textContent = `Asset content: ${t}`
})
