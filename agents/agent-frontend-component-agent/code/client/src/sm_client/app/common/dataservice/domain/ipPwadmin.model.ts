import { DomainBase } from '../domain/domainBase.model';
export interface IpPwadmin extends DomainBase {
    ipPwadminPk?: number;
    securityGroup?: string;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    editClosedInsp?: string;
    editClosedQty?: string;
    editClosedSerial?: string;
    businessUnit?: string;
    useTemplates?: string;
    insertCriteria?: string;
    allowEditKeyData?: string;
    allowOffline?: string;
    allowUnlockOffline?: string;
    allowConfigUpdate?: string;
    allowViewEditInspections?: string;
    allowEditInspectBy?: string;
    allowCompleteInspection?: string;
    allowUncheckFaiComplete?: string;
    allowCheckFaiRecComplete?: string;
    allowEditClsInspCrit?: string;
    allowConfigCreate?: string;
    allowInspectReverse?: string;
    allowIpCriteriaImport?: string;
    allowIpResultsImport?: string;
    allowInspDelete?: string;
}