import { NextResponse } from 'next/server'
export async function POST(req: Request){
  const { email, password } = await req.json()
  // Firebase auth logic here
  return NextResponse.json({ success: true, user: { email } })
}