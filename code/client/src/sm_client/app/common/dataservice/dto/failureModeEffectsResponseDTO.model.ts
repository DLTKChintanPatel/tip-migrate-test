import { BaseDTO } from '../dto/baseDTO.model';
import { FmeRecord } from '../domain/fmeRecord.model';
import { FmeTypeHist } from '../domain/fmeTypeHist.model';
import { FmeAdditionalInfoDTO } from '../dto/fmeAdditionalInfoDTO.model';
export interface FailureModeEffectsResponseDTO extends BaseDTO {
    fmeRecord?: FmeRecord;
    fmeType?: FmeTypeHist;
    additionalInfo?: FmeAdditionalInfoDTO;
    isFmeViewOnly?: boolean;
}