

export interface RecordLockFindFormRequestDTO {
     lockSn?: number;
     lockValue?: string;
     lockBy?: string;
     lockDateFrom?: Date;
     lockDateTo?: Date;
     moduleCode?: string;
     recordLocked?: string;
     lockedForOffline?: string;
     businessUnit?: string;
}