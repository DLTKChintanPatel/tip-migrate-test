import { SrCommodityStatus } from '../domain/srCommodityStatus.model';
export interface SrCommodityStatusSaveResponseDTO {
    isSuccess?: boolean;
    smRecord?: SrCommodityStatus;
    message?: string;
}