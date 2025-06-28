import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ProductSubgroupListRequestDTO extends BaseRequestDTO {
    productSubgroup?: string;
    productSubgroupDesc?: string;
    rstatus?: string;
}