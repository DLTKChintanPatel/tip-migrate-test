import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GtRepairCdRequestDTO extends BaseRequestDTO {
    repairCode?: string;
    repairDesc?: string;
    businessUnit?: string;
    status?: string;
    isNew?: boolean;
}
