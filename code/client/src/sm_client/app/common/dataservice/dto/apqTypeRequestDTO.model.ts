import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqTypeRequestDTO extends BaseRequestDTO {
    type?: string;
    typeRev?: number;
}