import { getAdjacentBlips, getBlipBySerial } from "@/lib/blip";
import { getErrorMessage } from "@/lib/core/errors";
import { jsonError, jsonSuccess, notFoundResponse } from "@/lib/api/responses";
import type { Blip } from "@/types/blip";

type BlipContextResponse = {
  item: Blip;
  newer: Blip | null;
  older: Blip | null;
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ serial: string }> }
) {
  try {
    const { serial } = await params;
    const item = await getBlipBySerial(serial);

    if (!item) {
      return notFoundResponse("Blip not found");
    }

    const serialNumber = parseInt(item.blip_serial, 10);
    const { newer, older } = Number.isNaN(serialNumber)
      ? { newer: null, older: null }
      : await getAdjacentBlips(serialNumber);

    return jsonSuccess<BlipContextResponse>({ item, newer, older });
  } catch (error: unknown) {
    console.error("Error in blip context GET:", error);
    return jsonError(getErrorMessage(error), 500);
  }
}
