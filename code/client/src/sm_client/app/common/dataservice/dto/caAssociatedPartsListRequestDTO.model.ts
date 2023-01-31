import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaAssociatedPartsListRequestDTO extends BaseRequestDTO {
    casn?: number;
}