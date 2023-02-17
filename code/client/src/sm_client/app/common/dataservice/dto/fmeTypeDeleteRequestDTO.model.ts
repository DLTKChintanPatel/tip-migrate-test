import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeTypeDeleteRequestDTO extends BaseRequestDTO {
    type?: string;
    typeRev?: number;
    override?: boolean;
}