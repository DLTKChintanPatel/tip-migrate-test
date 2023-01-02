import { BaseDTO } from '../dto/baseDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
export interface GSerialAssignRecordsForWosResponse extends BaseDTO {
    serialList?: GSerialAssign[];
}