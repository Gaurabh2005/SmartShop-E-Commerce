import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch("http://127.0.0.1:8000/v1/vision/demo-analyze", {
      cache: "no-store",
    });
    if (!response.ok) {
      return NextResponse.json({ detail: "Demo AI analysis failed" }, { status: response.status });
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error("AI Proxy GET failure:", err);
    return NextResponse.json({ detail: err.message || "Failed to reach AI service" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ detail: "No file provided" }, { status: 400 });
    }

    const aiForm = new FormData();
    aiForm.append("file", file);

    const response = await fetch("http://127.0.0.1:8000/v1/vision/analyze-photo", {
      method: "POST",
      body: aiForm,
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json({ detail: `AI worker error: ${errText}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error("AI Proxy POST failure:", err);
    return NextResponse.json({ detail: err.message || "Failed to reach AI service" }, { status: 500 });
  }
}
