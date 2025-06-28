import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormWarehouseRequestDTO extends BaseRequestDTO {
    warehouse?: string;
    location?: string;
    country?: string;
    reqBaanAutomation?: string;
    autoCompleteReceiver?: string;
}