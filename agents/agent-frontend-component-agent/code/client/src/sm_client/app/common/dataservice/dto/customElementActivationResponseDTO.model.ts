import { BaseDTO } from '../dto/baseDTO.model';
import { GUiCustomRecords } from '../domain/gUiCustomRecords.model';
import { GOperation } from '../domain/gOperation.model';
export interface CustomElementActivationResponseDTO extends BaseDTO {
    success?: boolean;
    customRecordDetail?: GUiCustomRecords;
    operationUpdated?: boolean;
    operationRecord?: GOperation;
}