
export interface CaBaseDTO {
    casn?: number;
    businessUnit?: string;
    loginId?: string;
    message?: string;
    messageType?: any;
    // Issue 2407204: Optimistic Locking Version Control
    version?: number;
}