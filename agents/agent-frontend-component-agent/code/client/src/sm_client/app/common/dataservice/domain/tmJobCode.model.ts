import { BaseInterface } from "./baseInterface.model";

export class TmJobCode implements BaseInterface {
    tmJobCodePk?: number;
    jobCode?: string;
    businessUnit?: string;
    jobCodeDesc?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: any;
}