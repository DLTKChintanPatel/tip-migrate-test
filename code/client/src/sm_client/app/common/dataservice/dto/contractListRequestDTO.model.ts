import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ContractListRequestDTO extends BaseRequestDTO {
    contract?: string;
}