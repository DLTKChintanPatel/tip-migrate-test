import { BaseInterface } from "./baseInterface.model";
import { GtRepairExt } from "./gtRepairExt.model";


export class GtRepair implements BaseInterface {
    gtRepairPk?: number;
    toolNum?: string;
    repairHrs?: string;
    repairCost?: number;
    repairCode?: string;
    loginid?: string;
    repairMtsn?: number;
    ncsn?: number;
    repairedBy?: string;
    repairSn?: number;
    businessUnit?: string;
    workOrder?: string;
    attachmentGrp?: number;
    gtype?: string;
    replaceByToolNum?: string;
    purchaseOrder?: string;
    ncRequired?: string;
    replaceAction?: string;
    RStatus?: string;
    repairStartDate?: Date;
    repairEndDate?: Date;
    rstatus?: string;
    gtRepairExt?: GtRepairExt;
}