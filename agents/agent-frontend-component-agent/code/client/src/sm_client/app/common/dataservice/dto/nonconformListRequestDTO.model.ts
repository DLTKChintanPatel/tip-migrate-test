import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NonconformListRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    serialNumber?: string;
}