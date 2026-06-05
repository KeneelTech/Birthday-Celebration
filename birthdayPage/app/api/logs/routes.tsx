import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get("limit") ?? "100")

    const supabase = await createClient()

    const { data, error } = await supabase
        .from("birthday_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit)

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
}