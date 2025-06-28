import { BaseDTO } from '../dto/baseDTO.model';
import { GProjectIdRelAudit } from '../domain/gProjectIdRelAudit.model';
export interface LoginIdProjectAccessHistoryResponseDTO extends BaseDTO {
    gProjectIdRelAuditList?: GProjectIdRelAudit[];
}