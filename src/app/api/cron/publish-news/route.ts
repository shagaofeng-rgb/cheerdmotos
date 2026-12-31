// Built-in news jobs are retired. Editor and external publishing routes are separate.
function retired() {
  return Response.json(
    { success: false, error: "news_automation_disabled" },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}

export const GET = retired;
export const POST = retired;
