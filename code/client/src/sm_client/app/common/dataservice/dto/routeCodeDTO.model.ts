import { BaseInterface } from "../domain/baseInterface.model";

export interface RouteCodeDTO extends BaseInterface {
    GRouteCodePk?: number;
    routeCode?: string;
    routeDesc?: string;
    auditTrailRevision?: number;
    RStatus?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    ncsn?: number;
    ncnumber?: string;
    ncLetter?: string;
    lineNumber?: number;
    origRouteCode?: string;
    workOrder?: string;
    routingRevision?: string;
    supersedePrev?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: string;
    routeType?: string;
    routeReleased?: string;
    routeNumber?: number
    routingSequenceId?: number
    alternate?: string;
    planNumber?: number;
    planRevision?: number;
    planApprovalStatus?: string;
    approvalMtsn?: number;
    attachGrpAppr?: number;
    hostManaged?: string;
    partNumber?: string;
    partRevision?: string;
}