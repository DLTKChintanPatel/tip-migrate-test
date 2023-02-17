import { BaseDTO } from '../dto/baseDTO.model';
import { RskRecord } from '../domain/rskRecord.model';
import { RskTypeHist } from '../domain/rskTypeHist.model';
import { RskAdditionalInfoDTO } from '../dto/rskAdditionalInfoDTO.model';
export interface RiskManagementResponseDTO extends BaseDTO {
    rskRecord?: RskRecord;
    rskType?: RskTypeHist;
    additionalInfo?: RskAdditionalInfoDTO;
    isRskViewOnly?: boolean;
}