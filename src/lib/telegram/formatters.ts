export function formatBlip(blip: { blip_serial: string; content: string; created_at: string }): string {
  const date = new Date(blip.created_at);
  const timeStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `<code>${blip.blip_serial}.</code> ${blip.content}\n<i>${timeStr}</i>`;
}

export function formatBloq(post: { title: string; slug: string; summary: string; publishedAt: string }): string {
  const date = new Date(post.publishedAt);
  const timeStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return `<b>${post.title}</b>\n${post.summary.slice(0, 100)}...\n<i>${timeStr}</i>`;
}

export function formatProject(project: { title: string; slug: string; description: string }): string {
  return `<b>${project.title}</b>\n${project.description.slice(0, 100)}...`;
}

export function formatVisit(visit: { city: string; country: string; org?: string; created_at: string }): string {
  const orgLine = visit.org ? `\nvia ${visit.org}` : '';
  return `🌍 New visitor from ${visit.city}, ${visit.country}${orgLine}`;
}
