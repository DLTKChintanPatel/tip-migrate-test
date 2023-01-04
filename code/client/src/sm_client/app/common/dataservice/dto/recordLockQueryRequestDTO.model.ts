import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface RecordLockQueryRequestDTO extends BaseRequestDTO {
    lockSn?: number;
    lockValue?: string;
    lockBy?: string;
    lockDateFrom?: Date;
    lockDateTo?: Date;
    moduleCode?: string;
    recordLocked?: string;
    lockedForOffline?: string;
    includeChildBU?: boolean;
}