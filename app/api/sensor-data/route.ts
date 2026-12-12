import { NextResponse } from 'next/server';

export async function GET() {
  const sensors = [];
  for (let x = 0; x < 5; x++) {
    for (let z = 0; z < 5; z++) {
      sensors.push({
        id: `${x}-${z}`,
        x,
        z,
        gravity: Math.random() * 8 + 2, // 2 to 10
        nitrogen: Math.random() * 100, // 0 to 100
        waterActive: Math.random() > 0.5,
      });
    }
  }
  
  return NextResponse.json({ sensors });
}
