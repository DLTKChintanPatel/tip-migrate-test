export interface QueryUserSavedRequestDTO {
    name?: string;
    queryType?: string;
    qDefault?: string;
    conditions?: string;
    savePublic?: string;
    supervisedLoginId?: string;
    securityGroups?: Array<number>;
    loginIds?: Array<string>;
}