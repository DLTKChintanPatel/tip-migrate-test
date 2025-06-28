import { BaseDTO } from '../dto/baseDTO.model';
export interface RepairOrderCloseCheckResponseDTO extends BaseDTO {
    canClose?: string;
    results?: string[];
}