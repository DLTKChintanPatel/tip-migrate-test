import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeToComplaint extends DomainBase {
    chTypeToComplaintPk?: number;
    chType?: string;
    complaintCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}