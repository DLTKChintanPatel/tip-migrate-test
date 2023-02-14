import { BaseDTO } from '../dto/baseDTO.model';
import { AmAuditToProc } from '../domain/amAuditToProc.model';
export interface AmAuditToProcessCodeSaveOrDeleteRequestDTO extends BaseDTO {
    amAuditToProcessCode?: AmAuditToProc[];
    amsn?: number;
}