
export interface ValidateApprovedGrpRequestDTO {
    loginid?: string;
    samlUser?: boolean;
    responsibleForAppr?: string;
    businessUnit?: string;
    passwd?: string;
    userChanged?: boolean;
    moduleName?: string;
    moduleSn?: number;
}