import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
export interface ModifyKeyDataSnAssignmentsRequestDTO extends BaseRequestDTO {
    gSerialAssignRec?: GSerialAssign;
    newSn?: string;
    newPn?: string;
    newWo?: string;
    commnetText?: string;
}