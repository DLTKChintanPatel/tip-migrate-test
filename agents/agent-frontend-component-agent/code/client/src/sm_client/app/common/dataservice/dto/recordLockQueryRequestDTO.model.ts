import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface RecordLockQueryRequestDTO extends BaseRequestDTO {
    lockSn?: number;
    lockValue?: string;
    lockBy?: string;
    lockDateFrom?: Date | string;
    lockDateTo?: Date | string;
    moduleCode?: string;
    recordLocked?: string;
    lockedForOffline?: string;
    includeChildBU?: boolean;
}