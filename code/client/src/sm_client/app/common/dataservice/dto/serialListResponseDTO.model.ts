import { BaseDTO } from '../dto/baseDTO.model';
export interface SerialListResponseDTO extends BaseDTO {
    serialList?: string[];
}