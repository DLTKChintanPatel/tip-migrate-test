import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpFirstPassYieldReportRequestDTO extends BaseRequestDTO {
    dateFrom?: string;
    dateTo?: string;
    workOrder?: string;
    partNumber?: string;
    operationCode?: string;
    factoryCode?: string;
    workCenter?: string;
    commodityCode?: string;
    partGroup?: string;
    project?: string;
    locationCode?: string;
    programCode?: string;
    groupBy?: string;
    yieldBy?: string;
}