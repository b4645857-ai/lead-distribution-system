let leads = [];

export async function GET() {
  return Response.json({
    success: true,
    data: leads,
  });
}

export async function POST(req) {

  const body = await req.json();

  leads.push(body);

  return Response.json({
    success: true,
    data: body,
  });
}