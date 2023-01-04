import { BaseInterface } from "./baseInterface.model";

export class ChCostWorkType implements BaseInterface{
    chCostWorkTypePk?: number;
    costWorkType?: string;
    businessUnit?: string;
    costWorkTypeDesc?: string;
    RStatus?: string;
    dateRevised?: Date;
    revisedBy?: string;
}