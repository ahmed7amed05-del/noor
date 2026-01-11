import { NextResponse } from 'next/server';
import namesData from '@/data/names.json';

export async function GET() {
    return NextResponse.json(namesData);
}
