import { DomainBase } from '../domain/domainBase.model';
export interface DmProcessReport extends DomainBase {
    dmProcessReportPk?: number;
    rptHeader?: string;
    rptOrder?: number;
    dfltLinesHeader?: number;
    dfltLinesBody?: number;
    dfltLinesFooter?: number;
    showReportTitle?: string;
    reportTitle?: string;
    showAuthor?: string;
    showOwner?: string;
    showTitle?: string;
    showProject?: string;
    showType?: string;
    showCategory?: string;
    showDepartment?: string;
    showRevision?: string;
    showDateReleased?: string;
    addPageHeader?: string;
    addPageFooter?: string;
    showApprovals?: string;
    businessUnit?: string;
    reportApprovalType?: string;
    pageHeaderMtsn?: number;
    pageFooterMtsn?: number;
    showChkoutinDetails?: string;
    showDmRevision?: string;
    revisedBy?: string;
    dateRevised?: string;
    pageHeaderText?: string;
    pageFooterText?: string;

    /// Non DB field
    pageHeaderTextUpdated?: boolean;
    pageFooterTextUpdated?: boolean;
}