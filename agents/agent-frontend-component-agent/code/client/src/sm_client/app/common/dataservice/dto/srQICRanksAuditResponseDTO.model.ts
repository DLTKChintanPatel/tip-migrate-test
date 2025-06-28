import { BaseDTO } from '../dto/baseDTO.model';
import { SrQicRanksAudit } from '../domain/srQicRanksAudit.model';
export interface SrQICRanksAuditResponseDTO extends BaseDTO {
    srQICRanksAuditList?: SrQicRanksAudit[];
}