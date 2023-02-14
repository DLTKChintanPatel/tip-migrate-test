import { BaseDTO } from '../dto/baseDTO.model';
import { GRouteCode } from '../domain/gRouteCode.model';
export interface RoutingAuditListResponseDTO extends BaseDTO {
    routeCodeList?: GRouteCode[];
}