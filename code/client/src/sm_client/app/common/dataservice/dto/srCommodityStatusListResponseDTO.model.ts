import { BaseDTO } from '../dto/baseDTO.model';
import { SrCommodityStatusResponseDTO } from '../dto/srCommodityStatusResponseDTO.model';
export interface SrCommodityStatusListResponseDTO extends BaseDTO {
    commodityStatusResponseDTO?: SrCommodityStatusResponseDTO[];
    businessUnit?: string;
}