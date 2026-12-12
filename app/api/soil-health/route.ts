import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { sensors } = await req.json();
    
    // In a real app we would query the actual Gemini API
    // const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const avgGravity = Math.round(sensors.reduce((acc: number, s: any) => acc + s.gravity, 0) / sensors.length);
    
    const narrative = `Based on the latest sensor sweep across ${sensors.length} nodes, the field's average 'Gravity' (moisture deficit) is elevated at ${avgGravity}. The Northwest quadrant shows acute stress, requiring attention if the predicted rain fails to materialize. However, the autonomous agent's preemptive 'Anti-Gravity' irrigation shutoff is the correct response to incoming precipitation, preventing topsoil erosion and saving approximately 1,200 gallons of water today.`;

    return NextResponse.json({ narrative });
  } catch (error) {
    return NextResponse.json({ narrative: "Unable to generate narrative at this time." }, { status: 500 });
  }
}
