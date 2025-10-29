import { DomainBase } from '../domain/domainBase.model';
export interface SnSpecInstructions extends DomainBase {
    snSpecInstructionsPk?: number;
    specInstSn?: number;
    specInstRev?: number;
    partNumber?: string;
    operationCode?: string;
    specInstOrder?: number;
    specInstMtsn?: number;
    attachmentGrp?: number;
    dateModified?: string;
    whoModified?: string;
    RStatus?: string;
    businessUnit?: string;
    routeCode?: string;
    workOrder?: string;
    stepOrder?: number;
    attachmentGrpViewable?: number;
    stepOrderSub?: number;
    partRevision?: string;
    routeNumber?: number;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    alternate?: string;
    changeEventNum?: number;
    planNumber?: number;
    planRevision?: number;
    planApprovalStatus?: string;
    approvalMtsn?: number;
    attachGrpAppr?: number;
    recordChanged?: string;
    planningApprovalType?: string;
    goperationPk?: number;
    launchExternalType?: string;
    specificInstruction?:any;
}