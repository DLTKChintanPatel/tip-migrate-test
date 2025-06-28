import { BaseDTO } from '../dto/baseDTO.model';
import { RecordLockStatusDTO } from '../dto/recordLockStatusDTO.model';
export interface RecordLockingResponseDTO extends BaseDTO {
    success?: boolean;
    lockStatus?: RecordLockStatusDTO;
}