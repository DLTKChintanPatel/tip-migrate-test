import { DomainBase } from '../domain/domainBase.model';
export interface AcPwadmin extends DomainBase {
    acPwadminPk?: number;
    securityGroup?: string;
    businessUnit?: string;
    alwFullOrLimitedLoginEdit?: number;
    alwApprScheduleRecPurge?: string;
    alwAddEditInterfaceProfile?: string;
    alwDeleteInterfaceProfile?: string;
    alwAccessConfigureSchema?: string;
    alwApplyView?: string;
    alwPreviewViewResults?: string;
    interfaceAgentAdministrator?: string;
}