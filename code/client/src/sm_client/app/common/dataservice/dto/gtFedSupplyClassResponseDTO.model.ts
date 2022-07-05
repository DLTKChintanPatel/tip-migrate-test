import {BaseDTO} from "./baseDTO.model";


export interface GtFedSupplyClassResponseDTO extends BaseDTO {
    fedSupplyClass?: string;
    fedSupplyClassDesc?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    dateRevised?: Date;
}