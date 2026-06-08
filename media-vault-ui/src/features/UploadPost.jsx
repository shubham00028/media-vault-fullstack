import { useState } from 'react'
import './UploadPost.css'

export const UploadPost = ({ onUploadSuccess }) => {
    const [title, setTitle] = useState('')
    const [file, setFile] = useState(null)
    const [status, setStatus] = useState('idle')

    const handleFileChange = (e) => {
        setFile(e.target.files[0])
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!title || !file) return alert('Please provide a title and an image.')

        setStatus('loading')

        const formData = new FormData()
        formData.append('title', title)
        formData.append('image', file)

        try {
            const response = await fetch('http://localhost:5000/api/posts', {
                method: 'POST',
                body: formData
            })

            if (response.ok) {
                setStatus('success')
                setTitle('')
                setFile(null)

                setTimeout(() => setStatus('idle'), 3000)

                if (onUploadSuccess) onUploadSuccess()
            } else (
                setStatus('error')
            )
        } catch (error) {
            console.error('Upload failed:', error)
            setStatus('error')
        }
    }

  return (
    <div className='upload-container'>
      <h2>Create a Post</h2>

      <form onSubmit={handleSubmit} className="upload-form">
        <div className="input-group">
            <label>Caption</label>
            <input
             type="text"
             placeholder="What's on your mind?"
             value={title}
             onChange={(e) => setTitle(e.target.value)}
             disabled = {status === 'loading'} 
            />
        </div>
        <div className="input-group">
            <label>Image</label>
            <input
             type="file"
             accept='image/*'
             onChange={handleFileChange}
             disabled = {status === 'loading'} 
            />
        </div>

        <button
         type="submit"
         disabled={status === 'loading'}
         className={status === 'loading' ? 'loading-btn' : ''}
        >
            {status === 'loading' ? 'Uploading to cloud...' : 'Publish'}
        </button>
      </form>

      {status === 'success' && <p className='success-msg'>✅ Post uploaded successfully!</p>}
      {status === 'error' && <p className='error-msg'> ❌ Something went wrong.</p>}
    </div>
  )
}
