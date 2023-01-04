import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ContractLocationRelDeleteRequestDTO extends BaseRequestDTO {
    gcontractLocationRelPk?: number;
    contract?: string;
}

