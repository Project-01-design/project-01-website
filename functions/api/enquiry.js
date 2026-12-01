export async function onRequestPost({ request }) {
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxY3snD8DPjUWSNhQ1yErCJALPJWI7pIDHDAL5fzL5nreiTAYdPNhk16qGEFCw8m5Uh/exec";

  try {
    const data = await request.json();

    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data),
      redirect: "follow"
    });

    const result = await response.json();

    if (!response.ok || result.success !== true) {
      return Response.json({ success: false }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false }, { status: 500 });
  }
}
