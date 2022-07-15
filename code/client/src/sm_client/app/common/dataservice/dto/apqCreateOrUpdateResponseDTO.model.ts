import { BaseDTO } from '../dto/baseDTO.model';
import { AdvProductQualityResponseDTO } from '../dto/advProductQualityResponseDTO.model';
import { ApqListResultDTO } from '../dto/apqListResultDTO.model';
export interface ApqCreateOrUpdateResponseDTO extends BaseDTO {
    apqData?: AdvProductQualityResponseDTO;
    validationFailed?: boolean;
    apqListRow?: ApqListResultDTO;
    approvalOrLoginIdRequired?: boolean;
}