import { BaseDTO } from "./baseDTO.model";

export interface GtFedSupplyCodeResponseDTO extends BaseDTO{
    fedSupplyCode?: string;
    fedSupplyCodeDesc?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    dateRevised?: string;
}