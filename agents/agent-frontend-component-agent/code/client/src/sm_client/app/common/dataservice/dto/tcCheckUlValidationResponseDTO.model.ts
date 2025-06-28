import { BaseDTO } from '../dto/baseDTO.model';
export interface TcCheckUlValidationResponseDTO extends BaseDTO {
    lowerLevelCompleted?: boolean;
    records?: string[];
}