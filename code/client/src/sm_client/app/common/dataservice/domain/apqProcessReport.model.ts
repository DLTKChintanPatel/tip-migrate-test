import { DomainBase } from '../domain/domainBase.model';
export interface ApqProcessReport extends DomainBase {
    apqProcessReportPk?: number;
    apqRptType?: string;
    apqRptTypeOrder?: number;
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
    introText?: string;
    closeText?: string;
    pageHeaderText?: string;
    pageFooterText?: string;

    /// Non DB field
    introTextUpdated?: boolean;
    pageHeaderTextUpdated?: boolean;
    closeTextUpdated?: boolean;
    pageFooterTextUpdated?: boolean;
}