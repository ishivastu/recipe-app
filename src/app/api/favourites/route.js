import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import { favoritesTable } from "@/db/schema";

export const POST=async(req)=>{
    try {
        const { userId, recipeId, title, image, cookTime, servings } = await req.json();

        if(!userId || !recipeId || !title ){
            return NextResponse.json({error:"Missing required fields"},{status:400});
        }

        const result = await db.insert(favoritesTable).values({
            userId,
            recipeId,
            title,
            image,
            cookTime,
            servings
        }).returning();
        return NextResponse.json(result[0]);
    } catch (error) {
        console.log(error);
        return NextResponse.json({error:error.message},{status:500});
        
    }
}