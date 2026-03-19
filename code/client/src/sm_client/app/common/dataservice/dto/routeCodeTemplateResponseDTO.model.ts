
export interface RouteCodeTemplateResponseDTO {
    selected?: string;
    updated?: string;
    routeCode?: string;
    routeDesc?: string;
    auditTrailRevision?: number;  // TFS-2434522: Renamed from routeRev to match backend RouteCodeTemplateResponseDTO
    routeNumber?: number;
    operationCode?: string;
    launchExternalType?: string;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
    stepOrder?: number;
    stepOrderDesc?: string;
    stepOrderSub?: number;
    reworkStep?: string;
    businessUnit?: string;
    opcodeRevision?: number;
    hostOrganization?: string;
    planNumber?: number;
    planRevision?: number;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    alternate?: string;
}