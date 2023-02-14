import { BaseDTO } from '../dto/baseDTO.model';

export interface ValidatePasswordResponseDTO extends BaseDTO {
    isValid?: boolean;
}