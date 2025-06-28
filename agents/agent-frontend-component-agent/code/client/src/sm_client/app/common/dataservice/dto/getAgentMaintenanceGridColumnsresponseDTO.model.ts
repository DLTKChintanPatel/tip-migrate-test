import { BaseDTO } from '../dto/baseDTO.model';
import { AgnetMaintenanceGridDynamicColumnDTO } from './agnetMaintenanceGridDynamicColumnDTO.model';
export interface GetAgentMaintenanceGridColumnsresponseDTO extends BaseDTO {
    columns?: AgnetMaintenanceGridDynamicColumnDTO[][];
}