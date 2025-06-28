import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { GRouteCode } from '../domain/gRouteCode.model';
export interface MassUpdateRoutingWorkOrderRequestDTO extends BaseRequestDTO {
    workOrderList?: GWorkOrders[];
    routeCode?: GRouteCode;
    newRouteCodeRev?: number;
}