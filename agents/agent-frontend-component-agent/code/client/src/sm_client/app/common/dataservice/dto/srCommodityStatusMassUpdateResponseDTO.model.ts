import { SrCommodityStatusSaveResponseDTO } from '../dto/srCommodityStatusSaveResponseDTO.model';
export interface SrCommodityStatusMassUpdateResponseDTO {
    message?: string;
    srCommodityStatusSaveResponseDTOList?: SrCommodityStatusSaveResponseDTO[];
}