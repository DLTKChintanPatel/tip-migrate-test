import { BaseDTO } from '../dto/baseDTO.model';
import { RouteCodeTemplateResponseDTO } from '../dto/routeCodeTemplateResponseDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface RouteCodeTemplateListUpdateDTO extends BaseDTO {
    routeCodeTemplateList?: RouteCodeTemplateResponseDTO[];
    operationRecord?: GOperation;
}