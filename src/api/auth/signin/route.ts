import { NextResponse } from "next/server";

let users: any[] = []; 

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  return NextResponse.json({ message: "Login successful", token: "mock-token-123" });
}
