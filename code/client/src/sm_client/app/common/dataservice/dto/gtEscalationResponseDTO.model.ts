import { BaseDTO } from '../dto/baseDTO.model';
import { GtMasterResponseDTO } from '../dto/gtMasterResponseDTO.model';
import { GtPreventMaintenance } from '../domain/gtPreventMaintenance.model';
export interface GtEscalationResponseDTO extends BaseDTO {
    gtMasterResponseList?: GtMasterResponseDTO[];
    gtPreventMaintenances?: GtPreventMaintenance[];
}