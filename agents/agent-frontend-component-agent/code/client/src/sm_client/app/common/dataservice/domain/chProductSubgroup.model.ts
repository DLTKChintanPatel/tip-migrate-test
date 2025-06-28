import {BaseInterface} from "./baseInterface.model";

export class ChProductSubgroup implements BaseInterface{
    chProductSubgroupPk?: number;
    productSubgroup?: string;
    businessUnit?: string;
    productSubgroupDesc?: string;
    rstatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}