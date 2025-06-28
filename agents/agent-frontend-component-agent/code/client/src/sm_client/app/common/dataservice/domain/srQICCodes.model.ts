import {BaseInterface} from "./baseInterface.model";

export class SrQICCodes implements BaseInterface {
    qicCodesPk?: number;
    qicCode?: string;
    qicDesc?: string;
    businessUnit?: string;
    rstatus?: string;
    revisedBy?: string;
    dateRevised?: Date;
}