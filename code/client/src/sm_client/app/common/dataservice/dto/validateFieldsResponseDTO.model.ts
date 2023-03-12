import { BaseDTO } from '../dto/baseDTO.model';
export interface ValidateFieldsResponseDTO extends BaseDTO {
    valid?: boolean;
}