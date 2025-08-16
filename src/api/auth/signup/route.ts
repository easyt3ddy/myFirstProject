import { NextResponse } from "next/server";

let users: any[] = []; 

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  }

  
  if (users.find((u) => u.email === email)) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

 
  users.push({ email, password });
  return NextResponse.json({ message: "User created successfully" }, { status: 201 });
}
