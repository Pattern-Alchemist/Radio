import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createLiveKitToken } from '@/lib/livekit';

const bodySchema = z.object({
  consultationId: z.string().min(1)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bodySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload', details: parsed.error.flatten() }, { status: 400 });
    }

    const token = createLiveKitToken({ name: parsed.data.consultationId });

    if (!token) {
      return NextResponse.json(
        { error: 'Integration disabled: LiveKit missing key' },
        { status: 503 }
      );
    }

    return NextResponse.json(token);
  } catch (error) {
    return NextResponse.json({ error: 'Unable to create LiveKit session', details: String(error) }, { status: 500 });
  }
}
