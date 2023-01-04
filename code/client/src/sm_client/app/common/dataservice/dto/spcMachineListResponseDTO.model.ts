import { SpcMachines } from '../domain/spcMachines.model';
import { BaseDTO } from './baseDTO.model';

export interface SpcMachineListResponseDTO extends BaseDTO {
    spcMachineList?: (SpcMachines)[];
    message?: string;
    messageType?: string;
}