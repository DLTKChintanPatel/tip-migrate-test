import { BaseDTO } from './baseDTO.model';
import { ContractLocationRelDTO } from './contractLocationRelDTO.model'

export interface ContractLocationDataResponseDTO extends BaseDTO {
    contractLocationData?: (ContractLocationRelDTO) [];
}