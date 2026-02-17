// Redirect /blog to /posts (the blog is managed under /posts in Payload)
export const dynamic = 'force-dynamic'
export { default, generateMetadata } from '../posts/page'
