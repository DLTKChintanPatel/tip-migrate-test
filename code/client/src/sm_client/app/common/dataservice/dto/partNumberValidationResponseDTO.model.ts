import { BaseDTO } from '../dto/baseDTO.model';
export interface PartNumberValidationResponseDTO extends BaseDTO {
    isValid?: boolean;
    partNumber?: string;
    businesUnit?: string;
    traceBySerialNumber?: string;
    traceByLotCode?: string;
    traceByHeatCode?: string;
    traceByDateCode?: string;
    partDesc?: string;
}