import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtIntervalResultRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    intervalType?: string;
    businessUnit?: string;
}