import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GtFedSupplyCodeRequestDTO extends BaseRequestDTO{
    fedSupplyCode?: string;
    fedSupplyCodeDesc?: string;
    businessUnit?: string;
    status?: string;
    isNew?: boolean;
}