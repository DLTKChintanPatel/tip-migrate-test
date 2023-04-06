import { BaseDTO } from '../dto/baseDTO.model';
export interface SrPnCertParamsResponseDTO extends BaseDTO {
    useInSkipLot?: string;
    skipLotUseSupplier?: string;
    skipFrequency?: number;
    qualLotsReq?: number;
    overrideDays?: number;
}