import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { favoritesTable } from "@/db/schema";
import { eq } from "drizzle-orm";

export const GET = async (req, { params }) => {
  try {
    const { userId } = await params;

    const items = await db
      .select()
      .from(favoritesTable)
      .where(eq(favoritesTable.userId, userId));

    return NextResponse.json(items);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
};