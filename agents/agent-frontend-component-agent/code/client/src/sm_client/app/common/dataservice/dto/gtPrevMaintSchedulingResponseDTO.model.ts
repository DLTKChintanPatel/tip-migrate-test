import { BaseDTO } from '../dto/baseDTO.model';
import { GtPreventMaintenance } from '../domain/gtPreventMaintenance.model';
export interface GtPrevMaintSchedulingResponseDTO extends BaseDTO {
    gtPreventMaintenanceList?: GtPreventMaintenance[];
}