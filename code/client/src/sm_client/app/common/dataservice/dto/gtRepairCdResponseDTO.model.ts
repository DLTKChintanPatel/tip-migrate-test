import { BaseDTO } from './baseDTO.model';


export interface GtRepairCdResponseDTO extends BaseDTO {
    repairCode?: string;
    repairDesc?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    dateRevised?: Date;
}
