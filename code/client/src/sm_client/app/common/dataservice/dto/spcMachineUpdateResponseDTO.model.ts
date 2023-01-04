import { SpcMachines } from "../domain/spcMachines.model";
import { BaseDTO } from './baseDTO.model';

export interface SpcMachinesUpdateResponseDTO extends BaseDTO {
    spcMachine?: SpcMachines;
    message?: string;
    messageType?: string;
}