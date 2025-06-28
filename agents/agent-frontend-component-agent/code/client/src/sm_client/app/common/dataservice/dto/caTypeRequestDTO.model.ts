import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeRequestDTO extends BaseRequestDTO {
    type?: string;
    useRisk?: string;
}