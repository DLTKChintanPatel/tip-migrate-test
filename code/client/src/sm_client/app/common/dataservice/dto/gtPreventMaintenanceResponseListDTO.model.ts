import { GtPreventMaintenance } from '../domain/gtPreventMaintenance.model';
import { BaseDTO } from '../dto/baseDTO.model';
export interface GtPreventMaintenanceResponseListDTO extends BaseDTO {
    gtPreventMaintenanceList?: GtPreventMaintenance[];
}