import { DomainBase } from '../domain/domainBase.model';
export interface MdPwadmin extends DomainBase {
     securityGroup?: string;
     businessUnit?: string;
     alwAddRequirement?: string;
     allowApprovalOverride?: string;
     alwEditWorkOrder?: string;
     mdPwadminPk?: number;
}
