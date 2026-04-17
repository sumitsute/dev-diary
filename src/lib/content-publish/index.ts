import { telegramNotifier } from "@/lib/notifications/telegram-notifier";
import { composeContentMutationEffects } from "./effects";
import { homepageMutationEffect } from "./homepage-effect";
import { createTelegramMutationEffect } from "./telegram-effect";

export type { ContentMutationEffect } from "./types";

export const contentMutationEffects = composeContentMutationEffects([
  createTelegramMutationEffect(telegramNotifier),
  homepageMutationEffect,
]);
