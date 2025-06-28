import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GtConsumablesListRequestDTO extends BaseRequestDTO{
    itemNumber?: string;
    itemDesc?: string;
    category?: string;
    manufacturer?: string;
    cost?: string;
}