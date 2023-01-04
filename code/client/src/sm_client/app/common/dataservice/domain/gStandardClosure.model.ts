import { BaseInterface } from "./baseInterface.model";

export interface GStandardClosure extends BaseInterface {
    gstandardClosurePk?: number;
    uniquesn?: number;
    shortDesc?: string;
    standCloseMtsn?: number;
    loginid?: string;
    ndate?: Date;
    businessUnit?: string;
    attachmentGrp?: number;
    attachmentGrpTemplate?: number;
    RStatus?: string;
}