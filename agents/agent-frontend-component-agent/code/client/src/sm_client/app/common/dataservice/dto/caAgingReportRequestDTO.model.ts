import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaAgingReportRequestDTO extends BaseRequestDTO {
    caTypes?: string[];
    caStatuses?: string[];
    dateOfActionFrom?: string;
    dateOfActionTo?: string;
    canumber?: string;
    caPo?: string;
    caLn?: number;
    caSupplier?: string;
    caSupPn?: string;
    caPn?: string;
    caCommodity?: string;
    partStdCost?: number;
    caWhoResp?: string;
    factoryCode?: string;
    caLocation?: string;
    customerNumber?: string;
    caContract?: string;
    caProject?: string;
    caPriority?: string;
    caProgramcode?: string;
    workCenter?: string;
    groupBy?: string;
    showInactiveCaTypes?: boolean;
    showSqlQueryOnReport?: boolean;
    exportType?: string;
}