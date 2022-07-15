import { BaseDTO } from '../dto/baseDTO.model';
import { ApqRecord } from '../domain/apqRecord.model';
import { ApqTypeHist } from '../domain/apqTypeHist.model';
import { ApqAdditionalInfoDTO } from '../dto/apqAdditionalInfoDTO.model';
export interface AdvProductQualityResponseDTO extends BaseDTO {
    apqRecord?: ApqRecord;
    apqType?: ApqTypeHist;
    additionalInfo?: ApqAdditionalInfoDTO;
    isApqViewOnly?: boolean;
}