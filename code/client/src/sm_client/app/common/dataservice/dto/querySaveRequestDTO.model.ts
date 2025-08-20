export interface QuerySaveRequestDTO {
    id?: number;
    name?: string;
    queryType?: string;
    qDefault?: string;
    conditions?: string;
    savePublic?: string;
    supervisedLoginId?: string;
    securityGroups?: Array<number>;
    loginIds?: Array<string>;
    additionalProperties?: string;
    ownerId?: string;  // Requirement C: Track who last edited/owns the query
    clearOtherDefaults?: boolean;  // TWJ-6015-JMW-0001.22: Signal to clear conflicting defaults
}