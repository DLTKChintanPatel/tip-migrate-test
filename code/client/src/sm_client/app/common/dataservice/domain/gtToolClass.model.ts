import { BaseInterface } from "./baseInterface.model";

export class GtToolClass implements BaseInterface{
    gtToolClassPk?: number;
    toolClass?: string;
    toolClassDesc?: string;
    businessUnit?: string;
    RStatus?: string;
    dateRevised?: string;
    revisedBy?: string;
}