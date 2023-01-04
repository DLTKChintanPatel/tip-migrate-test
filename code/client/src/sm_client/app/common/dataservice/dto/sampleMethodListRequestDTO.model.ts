import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SampleMethodListRequestDTO extends BaseRequestDTO {
    planCode?: string;
    planName?: string;
    planOrder?: number;
    appliesToRi?: string;
    appliesToIp?: string;
}