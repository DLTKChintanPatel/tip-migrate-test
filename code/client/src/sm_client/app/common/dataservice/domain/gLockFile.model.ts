import { BaseInterface } from "./baseInterface.model";

export interface GLockFile extends BaseInterface {
    gLockFile?: number;
    lockSn?: number;
    lockBy?: string;
    lockDate?: string;
    moduleCode?: string;
    recordLocked?: string;
    businessUnit?: string;
    lockedForOffline?: string;
    lockValue?: string;
    sessionId?: string;
}