import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgWorkOrderRouteHeader extends StgMasterBase {
    workOrderRouteHeaderId?: number;
    workOrder?: string;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    templateRouteCodeUsed?: string;
    templateRouteRevUsed?: number;
    templateRouteNumberUsed?: number;
    workOrderStatus?: string;
}