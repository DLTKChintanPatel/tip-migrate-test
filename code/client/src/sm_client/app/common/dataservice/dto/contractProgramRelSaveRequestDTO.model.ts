import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GContractProgramRel } from '../domain/gContractProgramRel.model';
export interface ContractProgramRelSaveRequestDTO extends BaseRequestDTO {
    gContractProgramRel?: GContractProgramRel[];
    contract?: string;
    oldRecordKey?: number;
}