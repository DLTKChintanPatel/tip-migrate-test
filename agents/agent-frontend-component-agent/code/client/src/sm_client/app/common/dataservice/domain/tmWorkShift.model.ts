import {BaseInterface} from "./baseInterface.model";

export class TmWorkShift implements BaseInterface{
    tmWorkShiftPk?: number;
    workShift?: string;
    RStatus?: string;
    workShiftDesc?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}