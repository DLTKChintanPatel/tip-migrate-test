import { BaseDTO } from './baseDTO.model';

export interface BaseRequestDTO extends BaseDTO {
    businessUnit?: string;
    rStatus?: string;
    allowQueryLbu?: string;
    queryLbu?: boolean;
    supplierSiteCodeMap?: Map<string, Set<string>>;
}