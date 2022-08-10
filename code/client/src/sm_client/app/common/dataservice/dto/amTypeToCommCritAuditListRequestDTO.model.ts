import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface AmTypeToCommCritAuditListRequestDTO extends BaseRequestDTO {
    auditType?: string;
    description?: string;
}