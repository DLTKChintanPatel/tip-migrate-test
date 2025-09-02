import { BaseInterface } from "./baseInterface.model";

export class GBinLocationCodes implements BaseInterface{
    gBinLocationCodesPk?: number;
    binLocationCode?: string;
    binLocationCodeDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    fieldName?: string;
    revisedBy?: string;
    dateRevised? !: Date;
}