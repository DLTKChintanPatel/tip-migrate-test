export interface CaReportRequestDTO {
    casn?: number;
    casnList?: number[];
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
    caBusinessUnit?: string;
    caNumber?: string;
    reportBusinessUnit?: string;
}