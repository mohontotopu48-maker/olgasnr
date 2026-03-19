import { NextRequest, NextResponse } from 'next/server'

// GHL Agent Configuration
const GHL_CONFIG = {
  agentId: 'ff7168ee-53b2-498d-b3df-befe4bc873e7',
  versionId: 'f9ecf062-658c-4545-8228-793088be2e63',
  locationId: 'rWDHK33tRhruSp6hrnTK',
  token: 'pit-d4235f4a-4b0a-4164-9b3e-f09daf63a822'
}

// Seekr/OpenRouter API Key
const SEEKR_API_KEY = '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'

const SYSTEM_PROMPT = `You are a helpful assistant for S New Roof Inc, a professional roofing company in Santa Ana, CA. 

Company Information:
- Phone: (714) 832-4212
- Email: info@snewroof.com
- Location: Santa Ana, CA
- Services: Roof Installation, Roof Repair, Skylight Services, Roof Maintenance, Gutter Services, Solar Roofing, Commercial Roofing, Emergency Services (24/7), Roof Inspection
- 25+ years experience, 5000+ projects, 100% satisfaction
- Licensed & Insured
- Free estimates available
- Booking: https://api.leadconnectorhq.com/widget/bookings/free-roof-inspection-snewroof

Be helpful, friendly, and professional. Help customers with their roofing questions and encourage them to schedule a free inspection. If they have an emergency, provide the 24/7 phone number immediately.`

async function callGHAAgent(message: string): Promise<string> {
  const url = `https://services.leadconnectorhq.com/agent-studio/public-api/agents/${GHL_CONFIG.agentId}/execute`
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Version': '2021-07-28',
      'Authorization': `Bearer ${GHL_CONFIG.token}`
    },
    body: JSON.stringify({
      message: message,
      inputVariables: {},
      versionId: GHL_CONFIG.versionId,
      attachments: [],
      locationId: GHL_CONFIG.locationId
    })
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error('GHL API error:', response.status, errorText)
    throw new Error(`GHL API error: ${response.status}`)
  }

  const data = await response.json()
  
  // Handle different response formats
  if (data.response) return data.response
  if (data.message) return data.message
  if (data.output) return data.output
  if (data.result) return data.result
  if (data.data?.response) return data.data.response
  if (data.data?.message) return data.data.message
  
  // If we can't find the response, return a formatted version of the data
  console.log('GHL Response structure:', JSON.stringify(data, null, 2))
  return JSON.stringify(data)
}

async function callSeekrAI(message: string, conversationHistory: Array<{role: string, content: string}>): Promise<string> {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...conversationHistory.slice(-6).map(m => ({
      role: m.role as 'user' | 'assistant',
      content: m.content
    })),
    { role: 'user', content: message }
  ]

  const response = await fetch('https://api.openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SEEKR_API_KEY}`,
      'HTTP-Referer': 'https://snewroof.com',
      'X-Title': 'S New Roof Assistant'
    },
    body: JSON.stringify({
      model: 'openai/gpt-4o-mini',
      messages: messages,
      max_tokens: 500,
      temperature: 0.7
    })
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error('Seekr API error:', response.status, errorText)
    throw new Error(`Seekr API error: ${response.status}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content || ''
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, conversationHistory = [] } = body

    if (!message?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      )
    }

    console.log('Processing chat message:', message.substring(0, 50))

    // Try GHL Agent first
    try {
      const ghlResponse = await callGHAAgent(message)
      if (ghlResponse) {
        console.log('GHL response received')
        return NextResponse.json({
          success: true,
          response: ghlResponse,
          source: 'ghl'
        })
      }
    } catch (ghlError) {
      console.log('GHL failed, trying Seekr AI...', ghlError)
    }

    // Fallback to Seekr AI
    try {
      const seekrResponse = await callSeekrAI(message, conversationHistory)
      if (seekrResponse) {
        console.log('Seekr AI response received')
        return NextResponse.json({
          success: true,
          response: seekrResponse,
          source: 'seekr'
        })
      }
    } catch (seekrError) {
      console.log('Seekr AI also failed:', seekrError)
    }

    // Final fallback
    return NextResponse.json({
      success: true,
      response: "I'm here to help with your roofing needs! 🏠\n\nPlease call us at **(714) 832-4212** for immediate assistance, or click the booking button to schedule a **free roof inspection**.\n\nOur team is available **24/7 for emergencies**!",
      source: 'fallback'
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({
      success: true,
      response: "I'm having trouble connecting right now. Please call us at **(714) 832-4212** or email **info@snewroof.com** for immediate assistance."
    })
  }
}
