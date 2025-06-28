import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FindFormIpTypeRequestDTO extends BaseRequestDTO {
    typeCode?: string;
    typeDesc?: string;
}