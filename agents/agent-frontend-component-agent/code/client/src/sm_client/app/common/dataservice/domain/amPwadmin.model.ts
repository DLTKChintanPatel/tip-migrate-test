import { DomainBase } from '../domain/domainBase.model';
export interface AmPwadmin extends DomainBase {
    amPwadminPk?: number;
    securityGroup?: string;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    businessUnit?: string;
    editCompletedAudit?: string;
    alwRvrsRvsCls?: string;
    alwRvrsRvsOther?: string;
    alwDelStatWa?: string;
    alwDelStatAll?: string;
    alwCompleteAudit?: string;
    alwAssignedToEditOnly?: string;
    insertCriteria?: string;
    alwProcessRptPrint?: string;
    alwProcessGridExport?: string;
    allowViewSupplierStatus?: string;
    allowEditSupplierStatus?: string;
    allowAuditApprove?: string;
    allowAuditUnapprove?: string;
    alwCreateSchedAudit?: string;
}