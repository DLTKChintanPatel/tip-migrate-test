
export interface RiSpecCritQueryRequestDTO {
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    siteCode?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
    customer?: string;
    critCode?: string;
    dateRevisedFrom?: string;
    dateRevisedTo?: string;
    revisedBy?: string;
    skillLevel?: string;
    accountability?: string;
    businessUnit?: string;
    includeChildBU?: boolean;
    rStatus?: string;
    machineDataDeviceId?: string;
    queryLbu?: boolean;
}