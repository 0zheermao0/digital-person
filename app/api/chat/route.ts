import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const chatSchema = z.object({
  baseUrl: z.string().url(),
  apiKey: z.string().min(1, 'apiKey is required'),
  model: z.string().min(1, 'model is required'),
  systemPrompt: z.string().optional().default(''),
  temperature: z.number().min(0).max(2).default(0.7),
  messages: z.array(
    z.object({
      role: z.enum(['system', 'user', 'assistant']),
      content: z.string(),
    }),
  ),
});

export async function POST(request: NextRequest) {
  try {
    const body = chatSchema.parse(await request.json());
    const url = new URL('/chat/completions', body.baseUrl);
    const messages = body.systemPrompt
      ? [{ role: 'system' as const, content: body.systemPrompt }, ...body.messages]
      : body.messages;

    const response = await fetch(url.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
 Authorization: `Bearer ${body.apiKey}`,
      },
      body: JSON.stringify({
        model: body.model,
        messages,
        temperature: body.temperature,
        stream: false,
      }),
      cache: 'no-store',
    });

    const raw = await response.json().catch(() => ({}));

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'UPSTREAM_ERROR',
            message: raw?.error?.message || '模型服务调用失败',
          },
        },
        { status: response.status },
      );
    }

    const content = raw?.choices?.[0]?.message?.content;
    if (typeof content !== 'string') {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'INVALID_RESPONSE',
            message: '上游返回格式不符合预期',
          },
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: {
        role: 'assistant',
        content,
      },
      usage: {
        promptTokens: raw?.usage?.prompt_tokens ?? 0,
        completionTokens: raw?.usage?.completion_tokens ?? 0,
        totalTokens: raw?.usage?.total_tokens ?? 0,
      },
      raw,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'BAD_REQUEST',
            message: error.issues[0]?.message ?? '请求参数错误',
          },
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : '未知错误',
        },
      },
      { status: 500 },
    );
  }
}
