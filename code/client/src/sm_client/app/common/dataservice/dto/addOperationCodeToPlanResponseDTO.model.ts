import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface AddOperationCodeToPlanResponseDTO extends BaseDTO {
    operation?: GOperation;
}