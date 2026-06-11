import {NextResponse} from "next/server";

export async function GET() {
    const url= process.env.DB_URL;
    return NextResponse.json({
        url
    });
}