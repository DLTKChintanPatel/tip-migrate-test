import { BaseInterface } from "./baseInterface.model";

export class GClassCode implements BaseInterface{
    GClassCodePk?: number;
    classification?: string;
    description?: string;
    classCriticalityCode?: string;
    RStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised? !: Date;
}