import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeTypeRequestDTO extends BaseRequestDTO {
    type?: string;
    typeRev?: number;
}