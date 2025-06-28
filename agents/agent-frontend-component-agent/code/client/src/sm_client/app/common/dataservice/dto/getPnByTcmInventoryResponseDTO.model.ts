import { BaseDTO } from '../dto/baseDTO.model';
export interface GetPnByTcmInventoryResponseDTO extends BaseDTO {
    pnList?: string[];
}