import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface IpCommodityToCommonCritRequestDTO extends Omit<BaseRequestDTO, "rStatus"> {
    ipCommToCritPk?: number;
    commRefNum?: string;
    critCode?: string;
    critCodeOrder?: number;
    operationCode?: string;
    businessUnit?: string;
    warehouse?: string;
    loginId?: string;
    rStatus?: boolean;
    isNew?: boolean;
}