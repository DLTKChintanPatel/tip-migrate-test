import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtIntervalRequestDTO extends BaseRequestDTO {
    intervalType?: string;
    intervalDesc?: string;
    alwInterQtyCheckInUpdate?: string;
    alwInterQtyPmUpdate?: string;
    businessUnit?: string;
    rstatus?: string;
    isNew?: boolean;
}