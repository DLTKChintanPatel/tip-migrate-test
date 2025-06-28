import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
export interface updateGSerialAssignRequestDTO extends BaseRequestDTO {
    gSerialAssign?: GSerialAssign;
    memoText?: string;
    memoEdited?: boolean;
}