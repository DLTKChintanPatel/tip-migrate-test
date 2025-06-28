import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetWarehouseListRequestDTO extends BaseRequestDTO {
    warehouse?: string;
    location?: string;
    country?: string;
    reqBaanAutomation?: string;
    autoCompleteReceiver?: string;
    rStatus?: string;
    includeChild?: boolean;
    businessUnit?: string;
}