import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GLockFile } from '../domain/gLockFile.model';

export interface SaveRecordLockRequestDTO extends BaseRequestDTO {
    recordLock?: GLockFile;
}