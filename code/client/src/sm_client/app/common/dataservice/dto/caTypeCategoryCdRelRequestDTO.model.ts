import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeCategoryCdRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    caCategory?: string;
}