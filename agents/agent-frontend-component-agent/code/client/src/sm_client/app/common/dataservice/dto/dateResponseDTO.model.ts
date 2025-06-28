import { BaseDTO } from '../dto/baseDTO.model';
export interface DateResponseDTO extends BaseDTO {
    nextDateInRange?: string;
}