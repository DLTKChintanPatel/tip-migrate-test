import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface AddOperationCodeToPlanRequestDTO extends BaseRequestDTO {
    operation?: GOperation;
}