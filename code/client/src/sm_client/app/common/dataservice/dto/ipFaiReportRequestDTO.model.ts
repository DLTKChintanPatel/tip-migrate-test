
export interface IpFaiReportRequestDTO {
    businessUnit?: string;
    loginId?: string;
    ipsn?: number;
    printAttach?: boolean;
    partNumber?: string;
    partRevision?: string;
    firstDateFrom?: string;
    firstDateTo?: string;
    serialNum?: string;
    reviewedBy?: string;
    mfgProcessRef?: string;
    workOrder?: string;
}