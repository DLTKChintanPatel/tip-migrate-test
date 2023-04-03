import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtResultToolUsageHistRequestDTO extends BaseRequestDTO {
    gtsn?: number;
    businessUnit?: string;
}