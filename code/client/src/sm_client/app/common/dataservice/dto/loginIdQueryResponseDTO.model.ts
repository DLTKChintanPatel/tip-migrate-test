import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdDTO } from '../dto/loginIdDTO.model';
export interface LoginIdQueryResponseDTO extends BaseDTO {
    loginIdList?: LoginIdDTO[];
    message?: string;
    totalCount: number;
}