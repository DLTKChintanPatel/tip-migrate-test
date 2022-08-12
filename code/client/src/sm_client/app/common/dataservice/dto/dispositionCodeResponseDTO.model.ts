import { BaseDTO } from '../dto/baseDTO.model';
export interface DispositionCodeResponseDTO extends BaseDTO {
    disCode?: string;
    disLongDesc?: string;
}