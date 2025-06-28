import { BaseDTO } from '../dto/baseDTO.model';
export interface ValidateResponseDTO extends BaseDTO {
    valid?: boolean;
}