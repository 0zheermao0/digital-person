import { NextRequest, NextResponse } from 'next/server';
import { adaptExternalWorkflow, createMockWorkflow } from '@/lib/utils/workflow-adapter';

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const { searchParams } = new URL(request.url);

  const sourceUrl = searchParams.get('sourceUrl');
  const mode = searchParams.get('mode') || 'auto';

  // If a source URL is explicitly provided, always fetch from external
  if (sourceUrl) {
    try {
      const response = await fetch(sourceUrl, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: {
              code: 'EXTERNAL_FETCH_ERROR',
              message: `外部接口返回 ${response.status} ${response.statusText}`,
            },
          },
          { status: 502 },
        );
      }

      const raw = await response.json();
      const data = adaptExternalWorkflow(raw as Record<string, unknown>, id);
      return NextResponse.json({ ok: true, data });
    } catch (err) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'EXTERNAL_FETCH_ERROR',
            message: err instanceof Error ? err.message : '请求外部接口失败',
          },
        },
        { status: 502 },
      );
    }
  }

  // If mode is explicitly 'mock', return mock data
  if (mode === 'mock') {
    const data = createMockWorkflow(id);
    return NextResponse.json({ ok: true, data });
  }

  // 'auto' mode: return mock data for now; in production, this would
  // detect whether an external URL is configured and proxy accordingly.
  const data = createMockWorkflow(id);
  return NextResponse.json({ ok: true, data });
}