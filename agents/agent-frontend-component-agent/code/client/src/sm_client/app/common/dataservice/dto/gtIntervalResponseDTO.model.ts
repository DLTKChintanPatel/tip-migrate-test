import {BaseDTO} from "./baseDTO.model";


export interface GtIntervalResponseDTO extends BaseDTO {
    gtIntervalPk?: number;
    intervalType?: string;
    intervalDesc?: string;
    alwInterQtyCheckInUpdate?: string;
    alwInterQtyPmUpdate?: string;
    rstatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: Date;
}