import { BaseDTO } from '../dto/baseDTO.model';
import { ChangeManagementResponseDTO } from '../dto/changeManagementResponseDTO.model';
import { CmListResultDTO } from '../dto/cmListResultDTO.model';
export interface CmCreateOrUpdateResponseDTO extends BaseDTO {
    cmData?: ChangeManagementResponseDTO;
    validationFailed?: boolean;
    cmListRow?: CmListResultDTO;
    approvalOrLoginIdRequired?: boolean;
}