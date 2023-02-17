import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgWorkOrderRouteHeader extends StgMasterBase {
    workOrderRouteHeaderId?: number;
    workOrder?: string;
    mrpRouteRev?: string;
    templateRouteCodeUsed?: string;
    templateRouteRevUsed?: number;
    templateRouteNumberUsed?: number;
    workOrderStatus?: string;
}