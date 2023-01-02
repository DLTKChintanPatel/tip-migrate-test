import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetAmPartGroupToCommonCritListRequestDTO extends BaseRequestDTO{
    partGroup?: string;
    activatedCriterias?: boolean;
    getAllRecords?: boolean;
    businessUnit?: string;
    queryLbu?: boolean;
}