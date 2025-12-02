import { NextRequest, NextResponse } from 'next/server'

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434'
const QDRANT_URL = process.env.QDRANT_URL || 'http://localhost:6333'
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL

// Sistema de fallback: primero n8n, luego directo a Ollama
async function getAIResponse(message: string) {
  // Intentar con n8n si está configurado
  if (N8N_WEBHOOK_URL) {
    try {
      const response = await fetch(`${N8N_WEBHOOK_URL}/webhook/psycored-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: AbortSignal.timeout(30000),
      })
      if (response.ok) {
        return await response.json()
      }
    } catch (error) {
      console.log('n8n not available, trying direct Ollama')
    }
  }

  // Fallback: directo a Ollama (sin RAG)
  try {
    const ollamaResponse = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || 'llama3.1:8b',
        prompt: buildPrompt(message),
        stream: false,
      }),
      signal: AbortSignal.timeout(60000),
    })

    if (ollamaResponse.ok) {
      const data = await ollamaResponse.json()
      return { response: data.response, sources: [] }
    }
  } catch (error) {
    console.error('Ollama error:', error)
  }

  // Fallback final: respuesta predeterminada
  return {
    response: getDefaultResponse(message),
    sources: [],
  }
}

function buildPrompt(message: string): string {
  return `Sos un asistente especializado en reducción de daños de Psycored. Tu rol es:

1. Proveer información precisa sobre sustancias psicoactivas, efectos, riesgos y reducción de daños.
2. Nunca juzgar ni moralizar sobre el uso de sustancias.
3. Siempre priorizar la seguridad.
4. Si es una emergencia, recomendar llamar al 107 (Argentina).
5. Responder en español rioplatense, de forma cálida y cercana.
6. Ser conciso pero informativo.

Pregunta del usuario: ${message}

Respuesta:`
}

function getDefaultResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('emergencia') || lowerMessage.includes('sobredosis') || lowerMessage.includes('mal viaje')) {
    return '⚠️ Si estás en una emergencia o alguien está teniendo una crisis:\n\n' +
           '1. Llamá al 107 (emergencias en Argentina)\n' +
           '2. Si es un mal viaje, llevá a la persona a un lugar tranquilo, iluminado suavemente\n' +
           '3. Hablale con calma, recordale que está bajo los efectos y que va a pasar\n' +
           '4. Mantenela hidratada\n' +
           '5. No la dejes sola\n\n' +
           '¿Necesitás más información específica?'
  }
  
  if (lowerMessage.includes('hola') || lowerMessage.includes('holi')) {
    return '¡Hola! 👋 Soy el asistente de Psycored, especializado en reducción de daños. ' +
           'Puedo ayudarte con información sobre sustancias, efectos, riesgos, y prácticas de consumo más seguro. ' +
           '¿En qué puedo ayudarte?'
  }
  
  return 'Gracias por tu pregunta. En este momento estoy teniendo problemas para conectarme a mi base de conocimientos. ' +
         'Mientras tanto, te recomiendo explorar los artículos de Psycored en /articulos o consultar los recursos de ayuda en /recursos. ' +
         'Si es una emergencia, llamá al 107.'
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Mensaje inválido' },
        { status: 400 }
      )
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: 'Mensaje demasiado largo' },
        { status: 400 }
      )
    }

    const result = await getAIResponse(message)
    
    return NextResponse.json(result)
    
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { 
        response: 'Perdón, hubo un error procesando tu pregunta. Por favor intentá de nuevo.',
        sources: []
      },
      { status: 200 } // Devolvemos 200 con mensaje de error para no romper el frontend
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    status: 'ok', 
    message: 'Chat API disponible',
    ollama: OLLAMA_URL,
    n8n: N8N_WEBHOOK_URL ? 'configured' : 'not configured'
  })
}
