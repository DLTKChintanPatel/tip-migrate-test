import { BaseDTO } from '../dto/baseDTO.model';
import { CmRecord } from '../domain/cmRecord.model';
import { CmTypeHist } from '../domain/cmTypeHist.model';
import { CmAdditionalInfoDTO } from '../dto/cmAdditionalInfoDTO.model';
export interface ChangeManagementResponseDTO extends BaseDTO {
    cmRecord?: CmRecord;
    cmType?: CmTypeHist;
    additionalInfo?: CmAdditionalInfoDTO;
    isCmViewOnly?: boolean;
}