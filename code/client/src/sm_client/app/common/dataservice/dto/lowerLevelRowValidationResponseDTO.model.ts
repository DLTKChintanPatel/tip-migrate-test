import { BaseDTO } from '../dto/baseDTO.model';
export interface LowerLevelRowValidationResponseDTO extends BaseDTO {
    isValid?: boolean;
    businessUnit?: string;
    traceBySerialNumber?: string;
    traceByLotCode?: string;
    traceByHeatCode?: string;
    partDesc?: string;
    invalidFieldMessage?: string;
    notFoundFieldMessage?: string;
    notValidSnPnCombination?: string;
    traceByInventoryItemNumber?: string;
    id?: number;
}