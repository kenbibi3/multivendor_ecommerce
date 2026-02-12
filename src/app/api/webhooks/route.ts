import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { UserService } from "@/lib/userService";

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
  if (!WEBHOOK_SECRET) return new Response("Missing secret", { status: 500 });

  // Svix validation
  const h = headers();
  const svix_id = h.get("svix-id")!;
  const svix_timestamp = h.get("svix-timestamp")!;
  const svix_signature = h.get("svix-signature")!;
  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  // -----------------------------------------
  // CLERK → PRISMA SYNC
  // -----------------------------------------
  if (evt.type === "user.created" || evt.type === "user.updated") {
    const data = evt.data;

    // Sécurisation du type
    if (!data?.id) {
      console.error("Webhook user event WITHOUT ID");
      return new Response("Missing user ID", { status: 400 });
    }

    const prismaUser = await UserService.syncClerkToPrisma(data);

    if (prismaUser?.id) {
      await UserService.syncPrismaToClerk(prismaUser.id);
    }
  }

  // -----------------------------------------
  // USER DELETED
  // -----------------------------------------
  if (evt.type === "user.deleted") {
    const id = evt.data?.id;

    if (id) {
      await UserService.deleteUser(id);
    }
  }

  return new Response("OK", { status: 200 });
}
