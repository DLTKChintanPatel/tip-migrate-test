import { BaseDTO } from '../dto/baseDTO.model';
import { GSerialAssignDTO } from '../dto/gSerialAssignDTO.model';
export interface SerialAssignResponseDTO extends BaseDTO {
    serialAssignments?: GSerialAssignDTO[];
}