import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetCustomDataCalcRunTimeDataForSnRequestDTO extends BaseRequestDTO {
    snsn?: number;
    elementId?: number;
    snTransHistSnsn?: number;
    batchNumber?: string;
}