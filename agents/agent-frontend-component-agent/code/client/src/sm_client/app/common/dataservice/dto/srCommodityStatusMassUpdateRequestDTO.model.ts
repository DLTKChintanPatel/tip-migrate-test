import { SrCommodityStatusSaveRequestDTO } from '../dto/srCommodityStatusSaveRequestDTO.model';
export interface SrCommodityStatusMassUpdateRequestDTO {
    commodityRecords?: SrCommodityStatusSaveRequestDTO[];
    businessUnit?: string;
    supplierNumber?: string;
    siteCode?: string;
}