import { BaseDTO } from '../dto/baseDTO.model';
import { OpenWOWaitingOperationRoutingRecordResponseDTO } from '../dto/openWOWaitingOperationRoutingRecordResponseDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface OpenWOWithWaitingOperationRoutingRecordsUpdateDTO extends BaseDTO {
    openWOWaitingOperationRoutingList?: OpenWOWaitingOperationRoutingRecordResponseDTO[];
    operationRecord?: GOperation;
}