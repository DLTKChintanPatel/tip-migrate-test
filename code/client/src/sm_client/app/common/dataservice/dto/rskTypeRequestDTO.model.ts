import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskTypeRequestDTO extends BaseRequestDTO {
    type?: string;
    useRisk?: string;
}