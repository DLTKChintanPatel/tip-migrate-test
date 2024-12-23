import { BaseDTO } from '../dto/baseDTO.model';
export interface LowerLevelRowValidationResponseDTO extends BaseDTO {
    isValid?: boolean;
    businessUnit?: string;
    partDesc?: string;
    invalidFieldMessage?: string;
    notFoundFieldMessage?: string;
    notValidSnPnCombination?: string;
}