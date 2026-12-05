import { describe, expect, it } from "vitest";
import { canRegisterRole, canManageListing, canCreateEnquiry, isValidEnquiryStatus } from "./domain";
describe("AgriLink authorization and workflow rules", () => {
  it("allows only farmer and buyer self-registration", () => {
    expect(canRegisterRole()).toBe(true);
    expect(canRegisterRole("FARMER")).toBe(true);
    expect(canRegisterRole("BUYER")).toBe(true);
    expect(canRegisterRole("ADMIN")).toBe(false);
    expect(canRegisterRole("EXTENSION_OFFICER")).toBe(false);
  });
  it("allows listing owners and administrators to manage listings", () => {
    expect(canManageListing("farmer-1", "farmer-1", "FARMER")).toBe(true);
    expect(canManageListing("farmer-2", "farmer-1", "FARMER")).toBe(false);
    expect(canManageListing("admin-1", "farmer-1", "ADMIN")).toBe(true);
  });
  it("allows buyers to enquire only about another farmer's listing", () => {
    expect(canCreateEnquiry("BUYER", "buyer-1", "farmer-1")).toBe(true);
    expect(canCreateEnquiry("FARMER", "farmer-2", "farmer-1")).toBe(false);
    expect(canCreateEnquiry("BUYER", "farmer-1", "farmer-1")).toBe(false);
  });
  it("accepts only supported enquiry status updates", () => {
    expect(isValidEnquiryStatus("ACCEPTED")).toBe(true);
    expect(isValidEnquiryStatus("DECLINED")).toBe(true);
    expect(isValidEnquiryStatus("COMPLETED")).toBe(true);
    expect(isValidEnquiryStatus("PENDING")).toBe(false);
    expect(isValidEnquiryStatus("RANDOM")).toBe(false);
  });
});
