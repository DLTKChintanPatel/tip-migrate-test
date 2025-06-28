import { BaseInterface } from "./baseInterface.model";

export interface GtInventoryTrans extends BaseInterface {
    gtInventoryTransPk?: number;
    itemNumber?: string;
    gtype?: string;
    stockRoom?: string;
    transQty?: number;
    transDate?: string;
    transBy?: string;
    workOrder?: string;
    transStatus?: string;
    unitOfMeasure?: string;
    businessUnit?: string;
    cost?: number;
    extendedCost?: number;
    commentsMtsn?: number;
}