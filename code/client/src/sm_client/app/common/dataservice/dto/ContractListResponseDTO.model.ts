import { BaseDTO } from './baseDTO.model';
import { NcGeneralContractDataDTO } from './NcGeneralContractDataDTO.model';

export interface ContractListResponseDTO extends BaseDTO {
    contractList?: (NcGeneralContractDataDTO) [];
}