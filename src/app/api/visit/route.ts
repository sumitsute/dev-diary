import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import { getSupabaseServerClient } from "@/lib/supabaseServerClient";
import { noStoreHeaders } from "@/lib/api/constants";
import { jsonError } from "@/lib/api/responses";
import { initBot } from "@/lib/telegram-bot";
import { replies } from "@/lib/telegram-replies";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (body.city || body.country_code) {
            const { data: existingVisit } = await supabase
                .from('visits')
                .select('ip')
                .eq('ip', body.ip)
                .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
                .limit(1);

            const isNewVisitor = !existingVisit || existingVisit.length === 0;

            const { error: insertError } = await supabase
                .from('visits')
                .insert([
                    {
                        ip: body.ip,
                        network: body.network,
                        city: body.city,
                        region: body.region,
                        country: body.country_code,
                        postal: body.postal,
                        latitude: body.latitude,
                        longitude: body.longitude,
                        org: body.org,
                        timezone: body.timezone,
                    }
                ]);

            if (isNewVisitor && !insertError) {
                const channelId = process.env.TELEGRAM_CHANNEL_ID;
                if (channelId) {
                    try {
                        const bot = await initBot();
                        await bot.api.sendMessage(
                            channelId,
                            replies.newVisit(body.city, body.country_code, body.org),
                            { parse_mode: "HTML" }
                        );
                    } catch (notifyError) {
                        console.error("Failed to send visitor notification:", notifyError);
                    }
                }
            }
        }

        const queryClient = await getSupabaseServerClient();

        const { data: prevVisits, error: fetchError } = await queryClient
            .from('visits')
            .select('city, country, created_at')
            .neq('ip', body.ip)
            .order('created_at', { ascending: false })
            .limit(1);

        if (fetchError) {
            console.error(fetchError);
            return jsonError(fetchError.message, 500);
        }

        const { data: uniqueCount } = await queryClient.rpc('get_unique_visitor_count');

        const lastVisitor = prevVisits?.[0] ?? null;

        return NextResponse.json({ 
            lastVisitorLocation: lastVisitor 
                ? `${lastVisitor.city}, ${lastVisitor.country}` 
                : null,
            lastVisitTime: lastVisitor?.created_at ?? null,
            visitorCount: uniqueCount ?? null
        }, {
            headers: noStoreHeaders
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return jsonError(message, 500);
    }
}
