import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SpcNumResultRegisterRequestDTO extends BaseRequestDTO {
    sessionSn?: number;
    critSn?: number;
    measure?: number;
    endSubgroup?: boolean;
}