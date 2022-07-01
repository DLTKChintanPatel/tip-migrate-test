import { BaseDTO } from "./baseDTO.model";
import { AuditFindFormDTO } from "./auditFindFormDTO.model";

export interface AuditFindFormResponseDTO extends BaseDTO {
    auditList?: (AuditFindFormDTO)[];
}