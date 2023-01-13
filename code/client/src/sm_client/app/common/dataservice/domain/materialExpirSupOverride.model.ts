import { DomainBase } from '../domain/domainBase.model';
export interface MaterialExpirSupOverride extends DomainBase {
    materialExpirSupOverridePk?: number;
    modLinkFrom?: string;
    modLinkPk?: number;
    modLinkRev?: number;
    overrideMtsn?: number;
    overrideAttachmentGrp?: number;
    whoApproved?: string;
    overriddenFor?: string;
    dateApproved?: string;
    businessUnit?: string;
    inventoryItemNumber?: string;
    workOrder?: string;
    comments?: string;
}