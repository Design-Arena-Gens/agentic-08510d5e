'use client'

import { useState } from 'react'

interface GeneratedPost {
  topic: string
  headline: string
  caption: string
  hashtags: string[]
  emoji: string
  style: string
}

const TRENDING_TOPICS = [
  'AI & Machine Learning',
  'Web3 & Blockchain',
  'Quantum Computing',
  'Cybersecurity',
  'AR/VR Metaverse',
  'Edge Computing',
  '5G Technology',
  'Sustainable Tech',
  'DevOps & Cloud',
  'IoT Innovation'
]

const POST_STYLES = [
  'Professional',
  'Casual & Fun',
  'Educational',
  'Inspirational',
  'Minimalist'
]

export default function Home() {
  const [topic, setTopic] = useState('')
  const [style, setStyle] = useState('Professional')
  const [customDetails, setCustomDetails] = useState('')
  const [generatedPost, setGeneratedPost] = useState<GeneratedPost | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generatePost = async () => {
    if (!topic.trim()) {
      setError('Please enter or select a topic')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: topic.trim(),
          style,
          customDetails: customDetails.trim()
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate post')
      }

      const data = await response.json()
      setGeneratedPost(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const downloadImage = () => {
    // This would require a canvas implementation for real image generation
    alert('Image download would be implemented with canvas/html2canvas in production')
  }

  return (
    <div className="container">
      <header className="header">
        <h1>📱 Instagram Tech Post Generator</h1>
        <p>Create engaging Instagram posts about trending tech topics using AI</p>
      </header>

      <div className="main-content">
        <div className="card">
          <h2 style={{ marginBottom: '24px', color: '#333' }}>Generate Post</h2>

          <div className="trending-topics">
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#333' }}>
              Trending Topics
            </label>
            <div className="topic-chips">
              {TRENDING_TOPICS.map((t) => (
                <div
                  key={t}
                  className="topic-chip"
                  onClick={() => setTopic(t)}
                  style={topic === t ? { background: '#667eea', color: 'white', borderColor: '#667eea' } : {}}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Or Enter Custom Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., GPT-4 Vision, Rust programming..."
            />
          </div>

          <div className="form-group">
            <label>Post Style</label>
            <select value={style} onChange={(e) => setStyle(e.target.value)}>
              {POST_STYLES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Additional Details (Optional)</label>
            <textarea
              value={customDetails}
              onChange={(e) => setCustomDetails(e.target.value)}
              placeholder="Add any specific details, angles, or key points you want to include..."
            />
          </div>

          {error && <div className="error">{error}</div>}

          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={generatePost}
              disabled={loading}
            >
              {loading ? 'Generating...' : '✨ Generate Post'}
            </button>
          </div>
        </div>

        <div>
          {loading && (
            <div className="card loading">
              <div className="spinner"></div>
              <p>Generating your Instagram post...</p>
            </div>
          )}

          {!loading && generatedPost && (
            <div className="instagram-post">
              <div className="post-image">
                <div className="post-image-content">
                  <span className="emoji">{generatedPost.emoji}</span>
                  <h2>{generatedPost.headline}</h2>
                </div>
              </div>
              <div className="post-content">
                <div className="post-caption">{generatedPost.caption}</div>
                <div className="post-hashtags">
                  {generatedPost.hashtags.map((tag, i) => (
                    <span key={i}>#{tag} </span>
                  ))}
                </div>
                <button className="btn btn-primary download-btn" onClick={downloadImage}>
                  📥 Download Image
                </button>
              </div>
            </div>
          )}

          {!loading && !generatedPost && (
            <div className="card" style={{ textAlign: 'center', padding: '60px 30px', color: '#999' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>📱</div>
              <p>Your generated post will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
