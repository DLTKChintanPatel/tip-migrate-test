import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SpcNumResultsRegisterRequestDTO extends BaseRequestDTO {
    sessionSn?: number;
    critSn?: number;
    measures?: number[];
    critType?: string;
}