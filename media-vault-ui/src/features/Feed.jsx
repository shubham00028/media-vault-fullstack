import { useState, useEffect } from 'react'
import './Feed.css'

export const Feed = ({ refreshTrigger }) => {
    const [posts, setPosts] = useState([])
    const [status, setStatus] = useState('loading')

    const [editingId, setEditingId] = useState(null)
    const [editTitle, setEditTitle] = useState('')

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/posts')

                if (!response.ok) throw new Error('Failed to fetch from background')

                const data = await response.json()
                setPosts(data)
                setStatus('success')
            } catch (error) {
                console.error('Error fetching posts:', error)
                setStatus('error')
            }            
        }
        fetchPosts()
    }, [refreshTrigger])

    const handleDelte = async (id) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this photo permanently?")

        if (!isConfirmed) return

        try {
            const response = await fetch(`http://localhost:5000/api/posts/${id}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                setPosts(posts.filter((post) => post._id !== id))
            } else {
                alert("Failed to delte post from the server.")
            }
        } catch (error) {
            console.error("Delete network error:", error)
        }
    }

    const handleUpdateSubmit = async (id) => {
        if (!editTitle) return 
        try {
            const response = await fetch(`http://localhost:5000/api/posts/${id}`, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json"  
                },
                body: JSON.stringify({ title: editTitle })
            })

            if (response.ok) {
                setPosts(posts.map((post) => post._id === id ? { ...post, title: editTitle } : post))
                setEditTitle('')
                setEditingId(null)
            } else {
                alert("Failed to update caption.")
            }
        } catch (error) {
            console.error("Update network error:", error)
        }
    }

    if (status === 'loading') {
        return <div className="feed-message">Loading the vault... ⏳</div>
    }

    if (status === 'error') {
        return <div className="feed-message error">Could not load posts. ❌</div>
    }

    if (posts.length === 0) {
        return <div className="feed-message">the vault is empty. Upload something! 📭</div>
    }

  return (
    <div className='feed-container'>
      <h2>Recent Uploads</h2>

      <div className="photo-grid">
        {posts.map((post) => (
            <div key={post._id} className="post-card">
                <img src={post.imageUrl} alt={post.title} />
                <div className="post-info">
                    {editingId === post._id ? (
                        <div className="edit-mode-container">
                            <input
                             type="text" 
                             value={editTitle}
                             onChange={(e) => setEditTitle(e.target.value)}
                             className='edit-input'
                             autoFocus
                            />
                            <div className="edit-actions">
                                <button onClick={() => handleUpdateSubmit(post._id)} className='save-btn'>✔️</button>
                                <button onClick={() => setEditingId(null)} className='cancel-btn'>✖️</button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <p>{post.title}</p>
                            <div className="card-actions">
                                <button
                                    className='edit-btn'
                                    onClick={() => {
                                        setEditingId(post._id)
                                        setEditTitle(post.title)
                                    }}
                                >
                                    ✏️
                                </button>
                                <button className='delete-btn' onClick={() => handleDelte(post._id)}>🗑️</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}
