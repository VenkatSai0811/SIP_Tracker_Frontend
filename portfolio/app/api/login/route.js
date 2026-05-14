import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const response = await fetch("http://localhost:8000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(result, { status: response.status });
    }

    const nextResponse = NextResponse.json(result, { status: response.status });
    if (result.token) {
      nextResponse.cookies.set("token", result.token, {
        path: "/",
        maxAge: 60 * 60,
      });
    }

    return nextResponse;
  } catch (error) {
    return NextResponse.json(
      {
        message: "Unable to complete login. Please try again.",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
