
export interface ChProcessReportRequestDTO {
    businessUnit?: string;
    chList?: number[];
    reportOption?: string;
    reportType?: string;
    printAttach?: boolean;
    headerImage?: boolean;
    includePopUpInformation?: boolean;
}