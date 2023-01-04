import { BaseDTO } from '../dto/baseDTO.model';
import { GtMaster } from '../domain/gtMaster.model';
import { GtPreventMaintenance } from '../domain/gtPreventMaintenance.model';
export interface SaveGtEscalationDataRequestDTO extends BaseDTO {
    gtype?: string;
    stockRoom?: string;
    toolNum?: string;
    businessUnit?: string;
    escCalibLoginid?: string;
    escCalibDate?: string;
    escTransLoginid?: string;
    escTransDate?: string;
    gtMaster?: GtMaster;
    gtPreventMaintenances?: GtPreventMaintenance[];
    escalationModified?: boolean;
}