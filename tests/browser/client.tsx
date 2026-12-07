import { useState } from 'hono/jsx'
import { createRoot } from 'hono/jsx/dom/client'
import { createInertiaApp } from '@ts-76/inertia-hono-jsx'
import * as pages from './pages'

const resolve = (name: string) => pages[name as keyof typeof pages]

if (new URLSearchParams(location.search).has('remount')) {
  createInertiaApp({
    resolve,
    progress: false,
    setup({ el, App, props }) {
      function MountControls() {
        const [mounted, setMounted] = useState(true)
        return (
          <>
            <button onClick={() => setMounted((current) => !current)}>Toggle app</button>
            {mounted && <App {...props} />}
          </>
        )
      }
      createRoot(el).render(<MountControls />)
    },
  })
} else {
  createInertiaApp({ resolve, progress: false })
}
