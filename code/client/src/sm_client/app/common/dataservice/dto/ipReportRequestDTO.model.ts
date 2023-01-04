export interface IpReportRequestDTO {
    businessUnit?: string;
    reportOption?: string;
    reportLayout?: string;
    includeCriteria?: boolean;
    includeMeasurement?: boolean;
    measurementInCriteria?: boolean;
    printAttachment?: boolean;
    includeGraphicImage?: boolean;
    includeToolNumberList?: boolean;
    showSqlQuery?: boolean;
    ipsn?: number;
    ipsnList?: number[];
}