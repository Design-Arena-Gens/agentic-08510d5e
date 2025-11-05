import { NextRequest, NextResponse } from 'next/server'

interface GenerateRequest {
  topic: string
  style: string
  customDetails?: string
}

const EMOJI_MAP: Record<string, string> = {
  'AI & Machine Learning': '🤖',
  'Web3 & Blockchain': '⛓️',
  'Quantum Computing': '⚛️',
  'Cybersecurity': '🔐',
  'AR/VR Metaverse': '🥽',
  'Edge Computing': '⚡',
  '5G Technology': '📡',
  'Sustainable Tech': '🌱',
  'DevOps & Cloud': '☁️',
  'IoT Innovation': '🌐'
}

function getEmoji(topic: string): string {
  for (const [key, emoji] of Object.entries(EMOJI_MAP)) {
    if (topic.toLowerCase().includes(key.toLowerCase())) {
      return emoji
    }
  }

  // Default emojis based on keywords
  if (topic.toLowerCase().includes('ai') || topic.toLowerCase().includes('artificial')) return '🤖'
  if (topic.toLowerCase().includes('security') || topic.toLowerCase().includes('privacy')) return '🔐'
  if (topic.toLowerCase().includes('data')) return '📊'
  if (topic.toLowerCase().includes('code') || topic.toLowerCase().includes('programming')) return '💻'
  if (topic.toLowerCase().includes('mobile')) return '📱'
  if (topic.toLowerCase().includes('web')) return '🌐'

  return '🚀'
}

function generateHeadline(topic: string, style: string): string {
  const templates = {
    'Professional': [
      `${topic}: The Future is Here`,
      `Understanding ${topic}`,
      `${topic} in 2025`,
      `The Evolution of ${topic}`
    ],
    'Casual & Fun': [
      `${topic} is WILD! 🔥`,
      `Let's Talk ${topic}!`,
      `${topic} Explained Simply`,
      `Why ${topic} Matters`
    ],
    'Educational': [
      `${topic} 101`,
      `Learn ${topic}`,
      `${topic}: A Deep Dive`,
      `Mastering ${topic}`
    ],
    'Inspirational': [
      `${topic}: Transform Your Future`,
      `The Power of ${topic}`,
      `${topic}: Dream Big`,
      `Innovate with ${topic}`
    ],
    'Minimalist': [
      topic,
      `${topic}.`,
      `${topic} //`,
      `// ${topic}`
    ]
  }

  const options = templates[style as keyof typeof templates] || templates['Professional']
  return options[Math.floor(Math.random() * options.length)]
}

function generateCaption(topic: string, style: string, customDetails?: string): string {
  const captions = {
    'Professional': `Exploring the latest developments in ${topic}. ${customDetails || 'This technology is reshaping how we work, innovate, and solve complex problems.'}\n\nKey insights:\n• Rapid advancement and adoption\n• Industry-wide transformation\n• Significant impact on productivity\n\nStay ahead of the curve and embrace the future of technology.`,

    'Casual & Fun': `Okay so ${topic} is absolutely incredible right now! 🤩\n\n${customDetails || 'The tech world is buzzing and for good reason.'}\n\nHere's the deal:\n→ It's getting better every day\n→ Everyone's talking about it\n→ You need to know about this!\n\nDrop a 🔥 if you're as excited as I am!`,

    'Educational': `Let's break down ${topic} 📚\n\n${customDetails || 'Understanding this technology is essential for anyone in tech.'}\n\nWhat you need to know:\n1. Core concepts and fundamentals\n2. Real-world applications\n3. Future potential and trends\n\nKnowledge is power. Keep learning, keep growing!`,

    'Inspirational': `${topic} is proof that we're living in an era of limitless possibilities. ✨\n\n${customDetails || 'Every day, brilliant minds are pushing boundaries and creating the future.'}\n\nRemember:\n💫 Innovation starts with curiosity\n💫 Change happens when we dare to imagine\n💫 The future belongs to those who build it\n\nWhat will YOU create?`,

    'Minimalist': `${topic}\n\n${customDetails || 'Transforming technology.'}\n\nSimple. Powerful. Essential.`
  }

  return captions[style as keyof typeof captions] || captions['Professional']
}

function generateHashtags(topic: string): string[] {
  const commonTags = ['tech', 'technology', 'innovation', 'futuretech', 'techtrends']

  const topicWords = topic.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(' ')
    .filter(word => word.length > 2)
    .slice(0, 3)

  const specificTags = topicWords.map(word => word.charAt(0).toUpperCase() + word.slice(1))

  const allTags = [...specificTags, ...commonTags]
  return allTags.slice(0, 8)
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json()
    const { topic, style, customDetails } = body

    if (!topic || !style) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate post content
    const generatedPost = {
      topic,
      headline: generateHeadline(topic, style),
      caption: generateCaption(topic, style, customDetails),
      hashtags: generateHashtags(topic),
      emoji: getEmoji(topic),
      style
    }

    // Simulate some processing time
    await new Promise(resolve => setTimeout(resolve, 1000))

    return NextResponse.json(generatedPost)
  } catch (error) {
    console.error('Error generating post:', error)
    return NextResponse.json(
      { error: 'Failed to generate post' },
      { status: 500 }
    )
  }
}
