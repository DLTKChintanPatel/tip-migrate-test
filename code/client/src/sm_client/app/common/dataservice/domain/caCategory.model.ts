import { BaseInterface } from "./baseInterface.model";

export class CaCategory implements BaseInterface{
    caCategoryPk?: number;
    caCategory?: string;
    caCategoryDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    dateRevised?: string;
    revisedBy?: string;
}