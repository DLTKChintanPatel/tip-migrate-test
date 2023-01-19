import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtOverdueAssetsReportRequestDTO extends BaseRequestDTO {
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    locationCode?: string;
    employee?: string;
    supplier?: string;
    assetType?: string;
    stockRoomLocation?: string;
    stockRoom?: string;
    transactionBy?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
}