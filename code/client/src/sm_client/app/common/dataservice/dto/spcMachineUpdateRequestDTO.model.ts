import { SpcMachines } from '../domain/spcMachines.model';

export interface SpcMachinesUpdateRequestDTO {
    spcMachine?: SpcMachines;
    isNew?: boolean;
    businessUnit?: string;
}