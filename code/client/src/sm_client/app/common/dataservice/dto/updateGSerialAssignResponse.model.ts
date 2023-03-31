import { BaseDTO } from '../dto/baseDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
export interface updateGSerialAssignResponse extends BaseDTO {
    serialAssign?: GSerialAssign;
}