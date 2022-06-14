import { BaseDTO } from "./baseDTO.model";
import { RecordLockStatusDTO } from './recordLockStatusDTO.model';
import { GLockFile } from '../domain/gLockFile.model';

export interface SaveRecordLockResponseDTO extends BaseDTO {
    recordLock?: GLockFile;
    lockStatus?: RecordLockStatusDTO;
}
