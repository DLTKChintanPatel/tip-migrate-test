
export interface CaHistoryReportRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caPn?: string;
    caPnCost?: number;
    caCommodity?: string;
    caLocation?: string;
    caWhoResp?: string;
    caPo?: string;
    caLn?: number;
    caSupplier?: string;
    caSupplierPartNumber?: string;
    caFactoryCode?: string;
    customerNumber?: string;
    caContract?: string;
    caProject?: string;
    caPriority?: string;
    caProgramcode?: string;
    workCenter?: string;
    groupBy?: string;
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    caStatus?: string[];
    caTypes?: string[];
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}