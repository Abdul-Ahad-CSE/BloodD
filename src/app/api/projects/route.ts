import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // Mock data for authenticated users
  const projects = [
    { id: 1, name: "Blood Drive Alpha", status: "Active" },
    { id: 2, name: "Community Awareness Campaign", status: "Planning" }
  ];

  return NextResponse.json(
    { 
      message: "Success",
      user: session.user,
      projects 
    },
    { status: 200 }
  );
}
