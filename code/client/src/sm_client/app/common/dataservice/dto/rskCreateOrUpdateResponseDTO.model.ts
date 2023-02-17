import { BaseDTO } from '../dto/baseDTO.model';
import { RiskManagementResponseDTO } from '../dto/riskManagementResponseDTO.model';
import { RskListResultDTO } from '../dto/rskListResultDTO.model';
export interface RskCreateOrUpdateResponseDTO extends BaseDTO {
    rskData?: RiskManagementResponseDTO;
    validationFailed?: boolean;
    rskListRow?: RskListResultDTO;
    approvalOrLoginIdRequired?: boolean;
}