import { NextResponse } from "next/server";
import { initBot } from "@/lib/telegram-bot";
import { replies } from "@/lib/telegram-replies";
import { projects } from "@/data/projects/projectData";
import { validateApiKey } from "@/lib/api/validation";
import { jsonError, jsonSuccess, unauthorizedResponse } from "@/lib/api/responses";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("K") || req.headers.get("X-Key");
    
    if (!validateApiKey(authHeader)) {
      return unauthorizedResponse();
    }

    let slug: string | undefined;
    const contentType = req.headers.get("content-type") || "";
    
    if (contentType.includes("application/json")) {
      try {
        const body = await req.json();
        slug = body?.slug;
      } catch {
        return jsonError("Invalid JSON body", 400);
      }
    } else {
      const text = await req.text();
      const params = new URLSearchParams(text);
      slug = params.get("slug") || undefined;
    }

    if (!slug) {
      return jsonError("Slug is required", 400);
    }

    const project = projects.find(p => p.slug === slug);
    if (!project) {
      return jsonError("Project not found", 404);
    }

    const channelId = process.env.TELEGRAM_CHANNEL_ID;
    if (!channelId) {
      console.error("TELEGRAM_CHANNEL_ID not configured");
      return jsonError("Telegram channel not configured", 500);
    }

    try {
      const bot = await initBot();
      await bot.api.sendMessage(
        channelId,
        replies.channelProject(project.slug, project.title, project.description),
        { parse_mode: "HTML" }
      );
    } catch (broadcastError) {
      console.error("Failed to broadcast project to channel:", broadcastError);
      const message = broadcastError instanceof Error ? broadcastError.message : "Failed to send notification";
      return jsonError(message, 500);
    }

    return jsonSuccess({ 
      success: true, 
      project: { 
        slug: project.slug, 
        title: project.title 
      } 
    });
  } catch (error: unknown) {
    console.error("Error in project notify POST:", error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return jsonError(message, 500);
  }
}
