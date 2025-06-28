import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ViewDPMResultsQueryRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    partGrp?: string;
    operationCode?: string;
    opportunities?: number;
    defects?: number;
    onePointDpm?: number;
    threePointDpm?: number;
    dateCalculatedFrom?: string;
    dateCalculatedTo?: string;
    appliesToAll?: string;
    appliesToIp?: string;
    appliesToSn?: string;
}