
export interface RiFaiReportRequestDTO {
    businessUnit?: string;
    loginId?: string;
    risn?: number;
    printAttach?: boolean;
    receiverNum?: string;
    partNumber?: string;
    partRevision?: string;
    manufacturer?: string;
    vNumber?: string;
    siteCode?: string;
    firstDateFrom?: string;
    firstDateTo?: string;
    serialNum?: string;
    reviewedBy?: string;
}