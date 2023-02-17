import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskReverseRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    comments?: string;
    reverseToStatus?: string;
    conditions?: string;
}