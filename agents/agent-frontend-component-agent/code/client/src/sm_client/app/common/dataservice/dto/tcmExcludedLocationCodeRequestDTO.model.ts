import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcmExcludedLocationCodeRequestDTO extends BaseRequestDTO {
    locateCode?: string;
    revision?: number;
}