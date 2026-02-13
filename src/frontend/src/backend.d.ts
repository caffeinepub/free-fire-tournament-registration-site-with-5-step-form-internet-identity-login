import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface TeamRegistration {
    paymentScreenshot: ExternalBlob;
    teamName: string;
    paymentMethod: string;
    gmailId: string;
    whatsappNumber: string;
    playerUIDs: Array<string>;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    /**
     * / **Admin Authentication Flow (`backend-admin-auth`):** This method authenticates admin users by comparing the provided token with a static admin token. If the tokens match, it initializes the admin privileges for the caller using the access control state.
     */
    authenticateAdmin(userProvidedToken: string): Promise<void>;
    getAllRegistrations(): Promise<Array<TeamRegistration>>;
    getAllRegistrationsWithSecurityCode(securityCode: string): Promise<Array<TeamRegistration>>;
    getCallerTeamRegistration(): Promise<TeamRegistration | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getTeamRegistration(user: Principal): Promise<TeamRegistration | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitTeamRegistration(teamName: string, playerUIDs: Array<string>, whatsappNumber: string, gmailId: string, paymentMethod: string, paymentScreenshot: ExternalBlob): Promise<void>;
}
