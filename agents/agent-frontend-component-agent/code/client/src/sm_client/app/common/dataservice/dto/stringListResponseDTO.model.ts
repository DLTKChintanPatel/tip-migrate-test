import { BaseDTO } from '../dto/baseDTO.model';
export interface StringListResponseDTO extends BaseDTO {
    list?: string[];
}