import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import { eq } from "drizzle-orm";
import { favoritesTable } from "@/db/schema";


export const DELETE=async(req,{params})=>{
    try {
        const { userId, recipeId } =await params;
        await db.delete(favoritesTable).where(and(eq(favoritesTable.userId, userId), eq(favoritesTable.recipeId, parseInt(recipeId))));
        return NextResponse.json({
            message:"Deleted successfully",
        });
        
    } catch (error) {
        console.log(error);
        return NextResponse.json({error:error.message},{status:500});
        
    }
}