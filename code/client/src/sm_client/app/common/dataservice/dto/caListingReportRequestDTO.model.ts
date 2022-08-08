import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaListingReportRequestDTO extends BaseRequestDTO {
    caTypes?: string[];
    caStatuses?: string[];
    caDateCreatFrom?: string;
    caDateCreatTo?: string;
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
    showInactiveCaTypes?: boolean;
    showSqlQueryOnReport?: boolean;
    exportType?: string;
}