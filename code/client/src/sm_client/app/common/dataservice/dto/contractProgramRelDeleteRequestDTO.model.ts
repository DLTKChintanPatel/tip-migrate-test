import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ContractProgramRelDeleteRequestDTO extends BaseRequestDTO {
    gcontractProgramRelPk?: number;
    contract?: string;
}