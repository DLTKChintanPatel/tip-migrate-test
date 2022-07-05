
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface GtFedSupplyClassRequestDTO extends BaseRequestDTO {
    fedSupplyClass?: string;
    fedSupplyClassDesc?: string;
    businessUnit?: string;
    status?: string;
    isNew?: boolean;
}