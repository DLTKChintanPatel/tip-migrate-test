import { AmAuditToCrit } from '../domain/amAuditToCrit.model';
export interface AuditTypeCommCritSaveRequestDTO {
    auditTypeCode?: string;
    activateCriterias?: boolean;
    auditAuditTypeToCommonCritList?: AmAuditToCrit[];
    loginId?: string;
}