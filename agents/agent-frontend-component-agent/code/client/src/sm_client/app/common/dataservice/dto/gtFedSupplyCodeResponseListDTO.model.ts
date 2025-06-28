import { BaseDTO } from "./baseDTO.model";
import { GtFedSupplyCodeResponseDTO } from "./gtFedSupplyCodeResponseDTO.model";

export interface GtFedSupplyCodeResponseListDTO extends BaseDTO{
    gtFedSupplyCodeList?: GtFedSupplyCodeResponseDTO[];
}