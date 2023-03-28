import { BaseDTO } from '../dto/baseDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
export interface SerialAssignGetResponseDTO extends BaseDTO {
    serialAssign?: GSerialAssign;
}