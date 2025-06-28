import { BaseDTO } from '../dto/baseDTO.model';
import { AmAuditToComm } from '../domain/amAuditToComm.model';
export interface AmAuditToCommSaveOrDeleteRequestDTO extends BaseDTO {
    amAuditToCommList?: AmAuditToComm[];
    amsn?: number;
}