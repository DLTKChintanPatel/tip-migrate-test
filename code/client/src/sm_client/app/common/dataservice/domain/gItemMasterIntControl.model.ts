
export interface GItemMasterIntControl {
    gItemMasterIntControlPk?: number;
    partNumber?: string;
    businessUnit?: string;
    controlType?: string;
    interval?: number;
    warnAt?: number;
    lifeLimited?: string;
    lifeLimit?: number;
    lifeLimitWarnAt?: number;
    whoModified?: string;
    dateModified?: string;
    itemMasterRevision?: number;
}