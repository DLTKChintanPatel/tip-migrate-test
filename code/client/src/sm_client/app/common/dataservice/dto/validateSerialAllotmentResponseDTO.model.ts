import { BaseDTO } from '../dto/baseDTO.model';
export interface ValidateSerialAllotmentResponseDTO extends BaseDTO {
    unassignedSerialNums?: number;
    avaliableSerialNums?: number;
}