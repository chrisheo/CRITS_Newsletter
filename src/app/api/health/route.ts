export function GET() {
  return Response.json({
    ok: true,
    service: "crits-newsletter",
    timestamp: new Date().toISOString(),
  });
}
