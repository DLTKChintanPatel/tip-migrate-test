import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { NcProLog } from '../domain/ncProLog.model';
export interface ProjectNcrApprovalRelSaveRequestDTO extends BaseRequestDTO {
    ncProjectToLoginRel?: NcProLog[];
    ncProject?: string;
    oldRecordKey?: number;
}