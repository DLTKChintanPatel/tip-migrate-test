import { DomainBase } from '../domain/domainBase.model';
export interface GRouteCode extends DomainBase {
    grouteCodePk?: number;
    routeCode?: string;
    routeDesc?: string;
    routeRev?: number;
    rstatus?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    ncsn?: number;
    ncnumber?: string;
    ncLetter?: string;
    lineNumber?: number;
    origRouteCode?: string;
    workOrder?: string;
    mrpRouteRev?: string;
    routingRevision?: string;  // TFS-2506384: Added for Manufacturing Plan module
    supersedePrev?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: string;
    routeType?: string;
    routeReleased?: string;
    routeNumber?: number;
    routingSequenceId?: number;
    alternate?: string;
    planNumber?: number;
    planRevision?: number;
    planApprovalStatus?: string;
    approvalMtsn?: number;
    attachGrpAppr?: number;
    partNumber?:number;
    partRevision?:number
    specInstSn?:number
}