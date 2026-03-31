import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
    // File ka rasta (path) set karein
    const filePath = path.resolve('.', 'public/BigLouOptimizer.zip');
    
    // Check karein ke file maujood hai ya nahi
    if (!fs.existsSync(filePath)) {
        return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // File ko read karein
    const fileBuffer = fs.readFileSync(filePath);

    // Response headers set karein taake browser download shuru kare
    return new NextResponse(fileBuffer, {
        headers: {
            'Content-Disposition': 'attachment; filename="BigLouOptimizer.zip"',
            'Content-Type': 'application/zip',
        },
    });
}