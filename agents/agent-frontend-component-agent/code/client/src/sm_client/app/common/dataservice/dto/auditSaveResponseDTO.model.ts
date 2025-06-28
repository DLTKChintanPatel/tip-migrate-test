import { BaseDTO } from '../dto/baseDTO.model';
import { AmResult } from '../domain/amResult.model';
export interface AuditSaveResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    amResult?: AmResult;
}