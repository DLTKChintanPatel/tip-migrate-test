
export interface RoutingListDTO {
    grouteCodePk?: number;
    routeCode?: string;
    routeDesc?: string;
    auditTrailRevision?: number;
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
    routingRevision?: string;
    supersedePrev?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostManaged?: string;
    hostLastImportDate?: string;
    routeType?: string;
    routeReleased?: string;
    routeNumber?: number;
    routingSequenceId?: number;
    alternate?: string;
    planNumber?: number;
    planRevision?: number;
    workCenter?: string;
    workCenterDesc?: string;
    partNumber?: string;
    partRevision?: string;
}