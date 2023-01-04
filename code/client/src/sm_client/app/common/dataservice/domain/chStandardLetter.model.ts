import { DomainBase } from '../domain/domainBase.model';
export interface ChStandardLetter extends DomainBase {
    chStandardLetterPk?: number;
    chLetterType?: string;
    businessUnit?: string;
    chLetterTypeOrder?: number;
    dfltLinesHeader?: number;
    dfltLinesFooter?: number;
    showAddress?: string;
    showReportedBy?: string;
    showCustomerName?: string;
    showSalutation?: string;
    salutation?: string;
    showIncident?: string;
    introductionMtsn?: number;
    showIntroduction?: string;
    showComplimentaryClose?: string;
    complimentaryClose?: string;
    showAuthor?: string;
    author?: string;
    showAuthorTitle?: string;
    authorTitle?: string;
    showSignature?: string;
    showInvestigationSummary?: string;
    closingMtsn?: number;
    showClosing?: string;
}