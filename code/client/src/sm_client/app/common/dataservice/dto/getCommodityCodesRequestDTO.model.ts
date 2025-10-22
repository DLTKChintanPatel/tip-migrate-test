import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetCommodityCodesRequestDTO extends BaseRequestDTO {
    commodityCode?: string;
    description?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    usingChildren?: boolean;
    includeInactive?: boolean;
}