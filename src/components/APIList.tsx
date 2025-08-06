import { useEffect, useState } from 'react'

type Post = {
    id: number
    title: string
    body: string
}

export default function APIList() {
    const [posts, setPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(res => res.json())
            .then(data => {
                setPosts(data)
                setLoading(false)
            })
    }, [])

    if (loading) return <div className='font-semibold text-2xl'>Loading...</div>

    return (
        <ul>
            {posts.map(post => (
                <li key={post.id} className='text-start p-4'>
                    <strong>{post.title}</strong>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>
    )
}