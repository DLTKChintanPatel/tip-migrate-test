import { DomainBase } from '../domain/domainBase.model';
export interface SnBomUpper extends DomainBase {
    snBomUpperPk?: number;
    ulsn?: number;
    ulPartNumber?: string;
    dateModified?: string;
    whoModified?: string;
    rstatus?: string;
    bomRevision?: number;
    businessUnit?: string;
    attachmentGrp?: number;
    ulBomMtsn?: number;
    ulPartRev?: string;
    workOrder?: string;
    ulRev?: number;
    bomConfigId?: string;
    lineReplaceableUnit?: string;
    customerReportable?: string;
    ulPartPlanner?: string;
    hostOrganization?: string;
    alternate?: string;
    hostMrpType?: string;
    hostLastImportDate?: string;
    partDesc?: string;
    externallyManaged?: string;
    partCriticalityCode?: string;
    itemMasterRStatus?: string;
}