import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LocationCodeRequestDTO extends BaseRequestDTO {
    appliesToAm?: string;
    appliesToCa?: string;
    appliesToCh?: string;
    appliesToGt?: string;
    appliesToIp?: string;
    appliesToNc?: string;
    appliesToRi?: string;
    appliesToTm?: string;
    appliesToDm?: string;
    appliesToSn?: string;
}