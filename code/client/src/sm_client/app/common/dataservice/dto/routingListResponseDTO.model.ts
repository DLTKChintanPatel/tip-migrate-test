import { BaseDTO } from '../dto/baseDTO.model';
import { RoutingListDTO } from '../dto/routingListDTO.model';
export interface RoutingListResponseDTO extends BaseDTO {
    routeList?: RoutingListDTO[];
    message?: string;
    totalCount?: number;
}
