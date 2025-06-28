import { BaseInterface } from "./baseInterface.model";

export class GComplaintCode implements BaseInterface {
    GComplaintCodePk?: number;
    complaintCode?: string;
    businessUnit?: string;
    complaintDesc?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}