import { BaseDTO } from "./baseDTO.model";
import { GCommCode } from '../domain/gCommCode.model';

export interface GetCommodityCodesResponseDTO extends BaseDTO {
    commodityCodeList?: (GCommCode)[];
}