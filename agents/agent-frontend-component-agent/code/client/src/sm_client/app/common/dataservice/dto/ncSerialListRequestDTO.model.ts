import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcSerialListRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    serialList?: string[];
}