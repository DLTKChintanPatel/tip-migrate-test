import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TraceableConfigurationLotCodeRequestDTO extends BaseRequestDTO {
    serialNumber?: string;
    partNumber?: string;
}