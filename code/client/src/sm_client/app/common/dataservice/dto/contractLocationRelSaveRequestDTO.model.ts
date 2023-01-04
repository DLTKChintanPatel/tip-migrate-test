import { BaseRequestDTO } from './baseRequestDTO.model';
import { GContractLocationRel } from '../domain/gContractLocationRel.model'

export interface ContractLocationRelSaveRequestDTO extends BaseRequestDTO {
    gContractLocationRel?: (GContractLocationRel) [];
    contract?: string;
    oldRecordKey?: number;
}