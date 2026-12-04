import { z } from "zod";
import { THEME_IDS } from "@/lib/themes";

export const RING_TYPES = ["or", "diamant", "argent", "coeur", "classique", "royal"] as const;
export type RingType = (typeof RING_TYPES)[number];

export const QUESTION_PRESETS = ["Veux-tu m'épouser ?", "Will you marry me?"] as const;

/** Prénom : lettres (accents compris), espaces, tirets, apostrophes. */
const firstName = z
  .string()
  .trim()
  .min(1, "Indique un prénom")
  .max(40, "40 caractères maximum")
  .regex(/^[\p{L}\p{M}][\p{L}\p{M}' \-.]*$/u, "Uniquement des lettres, espaces, tirets ou apostrophes");

export const stepNamesSchema = z.object({
  senderName: firstName,
  recipientName: firstName,
  recipientGender: z.enum(["elle", "lui"], { error: "Choisis « elle » ou « lui »" }),
});

export const stepRingSchema = z.discriminatedUnion("ringKind", [
  z.object({ ringKind: z.literal("model"), ringType: z.enum(RING_TYPES) }),
  z.object({ ringKind: z.literal("photo"), ringPhotoPath: z.string().min(1) }),
]);

export const stepMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Écris quelques mots")
    .max(1000, "1 000 caractères maximum"),
});

export const stepPersonalizeSchema = z
  .object({
    theme: z.enum(THEME_IDS),
    photoPaths: z.array(z.string().min(1)).min(1, "Ajoute au moins 1 photo").max(5, "5 photos maximum"),
    musicSource: z.enum(["none", "library", "upload"]),
    musicPath: z.string().min(1).nullable(),
    musicRightsConfirmed: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (v.musicSource !== "none" && !v.musicPath) {
      ctx.addIssue({ code: "custom", path: ["musicPath"], message: "Choisis une musique" });
    }
    if (v.musicSource === "upload" && !v.musicRightsConfirmed) {
      ctx.addIssue({
        code: "custom",
        path: ["musicRightsConfirmed"],
        message: "Confirme que tu as le droit d'utiliser ce morceau",
      });
    }
  });

export const stepQuestionSchema = z.object({
  question: z.string().trim().min(1, "Écris ta question").max(120, "120 caractères maximum"),
});

export const MESSAGE_MAX = 1000;
