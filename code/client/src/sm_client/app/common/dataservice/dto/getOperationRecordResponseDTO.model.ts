import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface GetOperationRecordResponseDTO extends BaseDTO {
    operationCodeRecord?: GOperation;
    success?: boolean;
}