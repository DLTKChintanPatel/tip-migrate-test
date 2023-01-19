import { BaseDTO } from '../dto/baseDTO.model';
export interface OperationStatusListResponseDTO extends BaseDTO {
    statusCodeList?: string[];
}