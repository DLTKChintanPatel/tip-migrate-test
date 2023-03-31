import { DomainBase } from '../domain/domainBase.model';
export interface MdPwadmin extends DomainBase {
    /*?: /*;
    lombok.Getter?: import;
    lombok.NoArgsConstructor?: import;
    lombok.Setter?: import;
    lombok.ToString?: import;
    */
    securityGroup?: string;
    businessUnit?: string;
    alwAddRequirement?: string;
    allowApprovalOverride?: string;
    alwEditWorkOrder?: string;
    mdPwadminPk?: number;
}