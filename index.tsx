import { Hono } from 'hono'
import type { FC } from 'hono/jsx'

const app = new Hono()

function Layout(props: { title: string; children: any }) {
  return (
    <html>
      <head>
        <title>{props.title}</title>
      </head>
      <body>{props.children}</body>
    </html>
  )
}

const Top: FC<{ messages: string[] }> = (props: {
  messages: string[]
}) => {
  return (
    <Layout title="My Hono App">
      <h1>Hello Hono!</h1>
      <a href="/about">About</a>
      <ul>
        {props.messages.map((message) => {
          return <li>{message}!!</li>
        })}
      </ul>
    </Layout>
  )
}

app.get('/', (c) => {
  const messages = ['Good Morning', 'Good Evening', 'Good Night', 'NO way']
  return c.html(<Top messages={messages} />)
})

app.get('/about', (c) => {
  return c.render(<Layout title="About Page">
    <h1>About Hono</h1>
    <p>Hono is a small, simple, and super fast web framework for Cloudflare Workers.</p>
  </Layout>)
})

export default app