export interface NcReportRequestDTO {
    businessUnit?: string;
    ncsn?: number;
    ncsnList?: number[];
    reportType?: string;
    selectedLetters?: string[];
    reportOption?: string;
    includePopUpInformation?: boolean;
    printRelatedAttachments?: boolean;
    showSqlQueryOnReport?: boolean;
    useEmail?: boolean;
    headerImage?: boolean;
    showSubassy?: boolean;
    includeSerials?: boolean;
    includeNonSerials?: boolean;
    onlySelectedLines?: boolean;
    customerReportable?: boolean;
    showPurchInsteadOfDispPopup?: boolean;
    showPurchInsteadOfClsPopup?: boolean;
}