import { db } from "@/lib/db";
import { clerkClient } from "@clerk/nextjs/server";
import { Role } from "@prisma/client";

export class UserService {

  // -----------------------------------------------------
  // 1. Clerk → Prisma : Synchronisation complète
  // -----------------------------------------------------
  static async syncClerkToPrisma(eventData: any) {
    const id = eventData.id;
    const email = eventData.email_addresses?.[0]?.email_address ?? "";
    const name = `${eventData.first_name ?? ""} ${eventData.last_name ?? ""}`.trim();
    const picture = eventData.image_url ?? "";

    const rawRole = eventData.private_metadata?.role;
    const validRoles = ["USER", "ADMIN", "SELLER"] as const;

    const role: Role =
      rawRole && validRoles.includes(rawRole as Role)
        ? (rawRole as Role)
        : "USER";

    return db.user.upsert({
      where: { id },
      update: { email, name, picture, role },
      create: { id, email, name, picture, role },
    });
  }

  // -----------------------------------------------------
  // 2. Prisma → Clerk : Synchronisation des metadata
  // -----------------------------------------------------
  static async syncPrismaToClerk(userId: string) {
    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) return null;

    // Seules les metadata peuvent être modifiées sur Clerk 5
    await clerkClient.users.updateUser(userId, {
      privateMetadata: { role: user.role },
      unsafeMetadata: {
        displayName: user.name,
        avatar: user.picture,
        emailMirror: user.email,
      },
    });

    return user;
  }

  // -----------------------------------------------------
  // 3. Suppression dans Prisma quand Clerk supprime un user
  // -----------------------------------------------------
  static async deleteUser(userId: string) {
    try {
      return await db.user.delete({ where: { id: userId } });
    } catch {
      return null;
    }
  }
}
