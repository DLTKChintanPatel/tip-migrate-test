import { BaseInterface } from "./baseInterface.model";

export class GApprReject implements BaseInterface{
    gApprRejectPk?: number;
    apprRejectReason?: string;
    apprRejectDesc?: string;
    appliesToCa?: string;
    appliesToCh?: string;
    appliesToDm?: string;
    appliesToNc?: string;
    rStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised? !: Date;
}