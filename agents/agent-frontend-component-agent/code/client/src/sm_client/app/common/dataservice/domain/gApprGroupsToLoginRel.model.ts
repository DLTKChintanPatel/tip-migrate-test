import { DomainBase } from '../domain/domainBase.model';
export interface GApprGroupsToLoginRel extends DomainBase {
    gapprGroupsToLoginRelPk?: number;
    approvalGroup?: string;
    businessUnit?: string;
    loginid?: string;
    appliesToModule?: string;
    useAsPrimary?: string;
    useAsEscalation?: string;
    dateModified?: string;
    whoModified?: string;
    appliesToApprovals?: string;
    firstName?: string;
    lastName?: string;
    appliesToDashboard?: string;
}