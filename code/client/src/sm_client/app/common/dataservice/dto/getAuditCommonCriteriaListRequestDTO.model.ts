import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GetAuditCommonCriteriaListRequestDTO extends BaseRequestDTO{
    commonCritCode?: string;
    description?: string;
    businessUnit?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    usingChildren?: boolean;
    querActiveInactive?: string;
}
