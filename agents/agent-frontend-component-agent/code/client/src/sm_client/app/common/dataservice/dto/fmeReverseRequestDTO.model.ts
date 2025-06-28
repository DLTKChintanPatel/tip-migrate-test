import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeReverseRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    comments?: string;
    reverseToStatus?: string;
    conditions?: string;
}