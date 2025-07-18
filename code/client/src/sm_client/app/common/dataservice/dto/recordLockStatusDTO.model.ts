import { BaseDTO } from "./baseDTO.model";

export interface RecordLockStatusDTO extends BaseDTO {
    lockSn?: number;
    moduleCode?: string;
    lockedBy?: string;
    dateLocked?: string;
    lockedByName?: string;
    isLocked?: boolean;
    lockValue?: string;
    lockedInOtherSession?: string;
    additionalInfo?: any;
}