import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ManufacturerRequestDTO extends BaseRequestDTO {
    manufacturer?: string;
}