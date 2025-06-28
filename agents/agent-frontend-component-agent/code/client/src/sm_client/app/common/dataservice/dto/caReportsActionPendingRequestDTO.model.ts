import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaReportsActionPendingRequestDTO extends BaseRequestDTO {
    caNumber?: string;
    caPn?: string;
    caSupplierPn?: string;
    caSupplier?: string;
    caWhoResp?: string;
    caPartStandardCost?: number;
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    caPo?: string;
    caCommodity?: string;
    caContract?: string;
    caProject?: string;
    caPriority?: string;
    caFactoryCode?: string;
    caLocation?: string;
    caProgramcode?: string;
    customerNumber?: string;
    workCenter?: string;
    reportOption?: string;
    showSqlQuery?: string;
    includeInactive?: string;
    businessUnit?: string;
    caLn?: number;
    caTypes?: string[];
    caStatus?: string[];
    isReportTypePDF?: boolean;
}