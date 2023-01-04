export class SnDevHistRpt {
    snDevHistRptPk?: number;
    snRptType?: string;
    businessUnit?: string;
    snRptTypeOrder?: number;
    listNc?: string;
    listLinkedCa?: string;
    listRiSummary?: string;
    listIpSummary?: string;
    listTiSummary?: string;
    useDevHistOnly?: string;
    showDevHistApproval?: string;
    addPageFooter?: string;
    pageFooterMtsn?: string;

    // Non DB Field
    bodyText?: string;
    isTextRevised?: string;
}