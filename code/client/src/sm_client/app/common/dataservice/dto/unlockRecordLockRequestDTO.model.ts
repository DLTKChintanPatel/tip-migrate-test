import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface UnlockRecordLockRequestDTO extends BaseRequestDTO {
    gLockFilePkList?: number[];
}