import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMInventoryPartDataDTO extends BaseRequestDTO {
    partNumber?: string;
    supplier?: string;
}