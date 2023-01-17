import { BaseDTO } from '../dto/baseDTO.model';
import { TmPersonnelAudit } from '../domain/tmPersonnelAudit.model';
import { TmPersonnelBumAudit } from '../domain/tmPersonnelBumAudit.model';
export interface TmPersonnelMasterAuditResponseDTO extends BaseDTO {
    tmPersonnelAuditList?: TmPersonnelAudit[];
    tmPersonnelBumAuditList?: TmPersonnelBumAudit[];
}