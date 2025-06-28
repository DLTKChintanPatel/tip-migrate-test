import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface RoutingOpResponseDTO extends BaseDTO {
    operationList?: GOperation[];
}