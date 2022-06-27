import { BaseInterface } from "../domain/baseInterface.model";

export interface RouteCodeDTO extends BaseInterface {
    GRouteCodePk?: number;
    routeCode?: string;
    routeDesc?: string;
    routeRev?: number;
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
    mrpRouteRev?: string;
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
    partNumber?: string;
    partRevision?: string;
}