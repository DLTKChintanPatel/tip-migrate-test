import { BaseInterface } from "./baseInterface.model";

export class FmeFailureMode implements BaseInterface {
    fmeFailureModePk?: number;
    failureMode?: string;
    RStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: Date ;
}