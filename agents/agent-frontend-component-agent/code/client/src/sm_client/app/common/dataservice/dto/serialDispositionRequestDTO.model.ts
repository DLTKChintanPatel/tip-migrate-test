import { BaseDTO } from '../dto/baseDTO.model';
export interface SerialDispositionRequestDTO extends BaseDTO {
    partNumber?: string;
    businessUnit?: string;
    serialList?: string[];
}