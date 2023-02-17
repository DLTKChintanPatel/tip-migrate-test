import { BaseDTO } from '../dto/baseDTO.model';
import { FailureModeEffectsResponseDTO } from '../dto/failureModeEffectsResponseDTO.model';
import { FmeListResultDTO } from '../dto/fmeListResultDTO.model';
export interface FmeCreateOrUpdateResponseDTO extends BaseDTO {
    fmeData?: FailureModeEffectsResponseDTO;
    validationFailed?: boolean;
    fmeListRow?: FmeListResultDTO;
    approvalOrLoginIdRequired?: boolean;
}