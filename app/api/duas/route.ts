import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    const filePath = path.join(process.cwd(), 'data', 'duas.json');
    const fileData = fs.readFileSync(filePath, 'utf8');
    const duas = JSON.parse(fileData);

    if (type) {
        const filtered = duas.filter((d: any) => d.section_id === type);
        return NextResponse.json(filtered);
    }

    return NextResponse.json(duas);
}
