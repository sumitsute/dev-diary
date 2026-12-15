import { getAdjacentBytes, getByteBySerial } from "@/lib/byte";
import { getErrorMessage } from "@/lib/core/errors";
import { jsonError, jsonSuccess, notFoundResponse } from "@/lib/api/responses";
import type { Byte } from "@/types/byte";

type ByteContextResponse = {
  item: Byte;
  newer: Byte | null;
  older: Byte | null;
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ serial: string }> }
) {
  try {
    const { serial } = await params;
    const item = await getByteBySerial(serial);

    if (!item) {
      return notFoundResponse("Byte not found");
    }

    const serialNumber = parseInt(item.byte_serial, 10);
    const { newer, older } = Number.isNaN(serialNumber)
      ? { newer: null, older: null }
      : await getAdjacentBytes(serialNumber);

    return jsonSuccess<ByteContextResponse>({ item, newer, older });
  } catch (error: unknown) {
    console.error("Error in byte context GET:", error);
    return jsonError(getErrorMessage(error), 500);
  }
}
