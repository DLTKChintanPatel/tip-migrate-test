import { BaseInterface } from "./baseInterface.model";

export class AmPfCodes implements BaseInterface {
    pfCode?: string;
    pfCodeDesc?: string;
    pfCodeStatus?: string;
    amPfCodesPk?: number;
    rStatus?: string;
    businessUnit?: string;
    dateRevised?: string;
    revisedBy?: string;
}