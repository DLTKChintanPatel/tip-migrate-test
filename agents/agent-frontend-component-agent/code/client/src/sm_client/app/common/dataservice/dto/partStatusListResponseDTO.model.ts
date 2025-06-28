import { BaseDTO } from '../dto/baseDTO.model';
import { PartStatusResponseDTO } from '../dto/partStatusResponseDTO.model';
export interface PartStatusListResponseDTO extends BaseDTO {
    partStatusResponseDTO?: PartStatusResponseDTO[];
    businessUnit?: string;
}