import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgWorkOrderRouteHeader extends StgMasterBase {
    workOrderRouteHeaderId?: number;
    workOrder?: string;
    mrpRouteRev?: string;
    templateRouterCodeUsed?: string;
    templateRouteRevUsed?: number;
    routingNumber?: number;
    workOrderStatus?: string;
}