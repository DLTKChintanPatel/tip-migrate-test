import { BaseDTO } from '../dto/baseDTO.model';
export interface DashboardDrillDownDTO extends BaseDTO {
    data?: Map<string, Object>[];
    headers?: string[];
    displayKeys?: string[];
    queryData?: string;
    dataTypes?: Map<string, string>;
}