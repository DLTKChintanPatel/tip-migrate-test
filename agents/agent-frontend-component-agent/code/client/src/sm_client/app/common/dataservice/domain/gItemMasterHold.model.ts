import { BaseInterface } from "./baseInterface.model";

export interface GItemMasterHold extends BaseInterface {
    gItemMasterHoldPk?: number;
    holdsn?: number;
    partNumber?: string;
    businessUnit?: string;
    revision?: number;
    activeHold?: string;
    partIsOnHold?: string;
    holdWoClose?: string;
    holdSnAssign?: string;
    holdCompleteConfig?: string;
    holdDeviceApproval?: string;
    holdConfigLower?: string;
    holdInternalSn?: string;
    holdScanStock?: string;
    holdTestInspect?: string;
    holdCompleteInspect?: string;
    holdRiInspect?: string;
    reasonForHoldMtsn?: number;
    attachGrpReason?: number;
    whoHeld?: string;
    dateHeld?: string;
    whoReleased?: string;
    dateReleased?: string;
    whoModified?: string;
    dateModified?: string;
    holdCompleteSfeOperation?: string;
    holdBeginInspect?: string;
    holdBeginRiInspect?: string;
    holdBeginSfeOperation?: string;
    isTextRevised?: string;
    isAttachmentRevised?: string;
    memoText?: string;
    highestRecord?: string;
}