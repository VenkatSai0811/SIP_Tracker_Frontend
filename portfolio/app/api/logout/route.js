import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const response = NextResponse.json(
      { message: "Logged out successfully" },
      { status: 200 }
    );

    // Delete the token cookie
    response.cookies.set("token", "", {
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        message: "Unable to complete logout. Please try again.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
