import { BaseDTO } from '../dto/baseDTO.model';
import { ContractProgramRelDTO } from '../dto/contractProgramRelDTO.model';
export interface ContractProgramDataResponseDTO extends BaseDTO {
    contractProgramData?: ContractProgramRelDTO[];
}