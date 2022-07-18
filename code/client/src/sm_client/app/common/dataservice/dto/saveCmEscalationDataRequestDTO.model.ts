import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmRecord } from '../domain/cmRecord.model';
export interface SaveCmEscalationDataRequestDTO extends BaseRequestDTO {
    cmRecord?: CmRecord;
    cmType?: string[];
    cmNumber?: string;
    nextEscDate?: string;
    selectedStatus?: string[];
}