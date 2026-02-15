import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WaitlistEntry {
    name: string;
    createdAt: Time;
    email: string;
}
export type Time = bigint;
export type WaitlistEntrySuccess = {
    __kind__: "error";
    error: WaitlistEntryError;
} | {
    __kind__: "success";
    success: WaitlistEntry;
};
export enum WaitlistEntryError {
    duplicateEmail = "duplicateEmail",
    internalError = "internalError"
}
export interface backendInterface {
    getWaitlistEntryByEmail(email: string): Promise<WaitlistEntry | null>;
    submitWaitlistEntry(name: string, email: string): Promise<WaitlistEntrySuccess>;
}
