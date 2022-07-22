import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FactoryListRequestDTO extends BaseRequestDTO {
    factoryCode?: string;
    factoryDesc?: string;
}