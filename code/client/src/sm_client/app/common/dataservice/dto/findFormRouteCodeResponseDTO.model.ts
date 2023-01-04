import { BaseDTO } from "./baseDTO.model";
import { RouteCodeDTO } from "./routeCodeDTO.model";

export interface FindFormRouteCodeResponseDTO extends BaseDTO {
    routeCodeList?: (RouteCodeDTO)[];
}