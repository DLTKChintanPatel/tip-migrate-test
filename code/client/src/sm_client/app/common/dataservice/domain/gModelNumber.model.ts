import { BaseInterface } from "./baseInterface.model";

export class GModelNumber implements BaseInterface{
    gModelNumberPk?: number;
    modelNumber?: string;
    businessUnit?: string;
    rstatus?: string;
    modelDesc?: string;
    modelNumberMtsn?: number;
    attachmentGrp?: number;
    revisedBy?: string;
    dateRevised?: string;
}