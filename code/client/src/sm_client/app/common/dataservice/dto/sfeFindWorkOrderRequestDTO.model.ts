import { BaseRequestDTO } from './baseRequestDTO.model';
import { PaginatedGridQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";

export interface SfeFindWorkOrderListRequestDTO extends BaseRequestDTO, PaginatedGridQueryType {
    workOrder?: string;
    partNumber?: string;
    serialnum?: string;
    partRevision?: string;
    adddate?: string[];
    jobdate?: string[];
    project?: string;
    contract?: string;
    priority?: string;
    schCompleteDate?: string[];
    workOrderType?: string;
    acctClassCode?: string;
    orderQty?: number;
    routeReleased?: string;
    workOrderStatus?: string[];
    planner?: string;
    subjobNum?: string;
    customerId?: string;
    woPriority?: number;
    woOffset?: number;
    workSupervisor?: string;
    templateRouteCodeUsed?: string;
    templateRouteRevUsed?: number;
    routeType?: string;
    traceMethod?: string;
    excludeWorkOrderOpSteps?: boolean;
    alternate?: string;
    checkAlternate?: boolean; // if true then will check alternate; if null then check for null alternate
    lotCode?: string;
    excludingWorkOrders?: string[];
    projectId?: number;
    taskId?: number;
    planningGroup?: string;
    warehouse?: string;
    hostOrganization?: string;
    parametersNeedToBeChecked?: string[];
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    checkRoutingRevision?: boolean;  // TFS-2506375: Renamed from checkMrpRouteRev
    planNumber?: number
    planRevision?: number
    fromScreen?: string;
    routeNumber?: number
    psupplierSiteCodeMap?: Map<string, Set<string>>
    requiresSerial?: boolean;
}