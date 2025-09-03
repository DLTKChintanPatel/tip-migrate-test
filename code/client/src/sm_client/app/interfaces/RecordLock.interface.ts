export interface RecordLock {
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[];
    readonly, recordLockModuleCode: string;

    setScreenReadOnly(): void;
    resetEditFlags(): void;
    refreshSelectedRecord(): void;
  }
  