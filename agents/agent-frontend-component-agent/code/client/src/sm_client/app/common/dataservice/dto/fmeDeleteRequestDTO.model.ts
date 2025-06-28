import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeDeleteRequestDTO extends BaseRequestDTO {
    fmesn?: number;
}