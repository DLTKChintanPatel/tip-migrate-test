import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdModelNumberRelDTO } from '../dto/loginIdModelNumberRelDTO.model';
export interface ModelNumberInfoResponseDTO extends BaseDTO {
    modelNumber?: string;
    modelDesc?: string;
    loginIdList?: LoginIdModelNumberRelDTO[];
}