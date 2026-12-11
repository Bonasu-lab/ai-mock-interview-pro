import { NextRequest } from 'next/server'

export async function POST(req: NextRequest){
  try{
    const { messages } = await req.json()

    if(!process.env.OPENAI_API_KEY){
      return Response.json({ reply: "OPENAI_API_KEY.env.local lo ledu Govindu! Key pettu." })
    }

    const res = await fetch('https://api.openai.com/v1/chat/completions',{
      method:'POST',
      headers:{
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type':'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {role:'system', content: 'You are a professional tech interviewer. Ask one question at a time.'},
        ...messages
        ]
      })
    })

    const data = await res.json()

    if(!data.choices){
      console.log(data)
      return Response.json({ reply: "API Key thappu leka balance ledu. Error: " + JSON.stringify(data) })
    }

    return Response.json({ reply: data.choices[0].message.content })
  }catch(e:any){
    return Response.json({ reply: "Server error: " + e.message })
  }
}