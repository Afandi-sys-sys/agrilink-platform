export type PlatformRole = "FARMER" | "BUYER" | "EXTENSION_OFFICER" | "ADMIN";
export const canRegisterRole = (role?: string): boolean => role === undefined || role === "FARMER" || role === "BUYER";
export const canManageListing = (actorId: string, ownerId: string, role: string): boolean => actorId === ownerId || role === "ADMIN";
export const canCreateEnquiry = (role: string, actorId: string, farmerId: string): boolean => role === "BUYER" && actorId !== farmerId;
export const isValidEnquiryStatus = (status: string): boolean => ["ACCEPTED", "DECLINED", "COMPLETED"].includes(status);
