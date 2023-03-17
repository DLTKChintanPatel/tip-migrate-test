import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaRequestDTO extends BaseRequestDTO {
    casn?: number;
}