import { BaseDTO } from '../dto/baseDTO.model';
import { AmResult } from '../domain/amResult.model';
export interface AuditSaveResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    amResult?: AmResult;
    // Issue 2407204: Updated version returned after successful save
    version?: number;
}