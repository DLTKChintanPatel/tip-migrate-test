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
}