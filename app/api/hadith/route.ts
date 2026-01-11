import { NextResponse } from 'next/server';
import hadithData from '@/data/hadith.json';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type) {
        const filtered = hadithData.filter(item => item.category === type);
        return NextResponse.json(filtered);
    }

    return NextResponse.json(hadithData);
}
