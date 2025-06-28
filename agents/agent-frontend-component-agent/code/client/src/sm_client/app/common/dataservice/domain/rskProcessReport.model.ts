export class RskProcessReport {
    rskProcessReportPk?: number;
    rskRptType?: string;
    rskRptTypeOrder?: number;
    showProcessing?: string;
    showApprovals?: string;
    showClosure?: string;
    showActionHist?: string;
    dfltLinesHeader?: number;
    dfltLinesBody?: number;
    dfltLinesFooter?: number;
    attention?: string;
    showAttention?: string;
    reportTitle?: string;
    showReportTitle?: string;
    introMtsn?: number;
    showIntroMtsn?: string;
    closeMtsn?: number;
    showCloseMtsn?: string;
    author?: string;
    showAuthor?: string;
    authTitle?: string;
    showAuthTitle?: string;
    businessUnit?: string;
    showBlankApproval?: string;
    showBlankClosure?: string;
    pageHeaderMtsn?: number;
    pageFooterMtsn?: number;
    addPageHeader?: string;
    addPageFooter?: string;

    // Non-DB Fields
    introMtsnText?: string;
    closeMtsnText?: string;
    pageHeaderMtsnText?: string;
    pageFooterMtsnText?: string;
}