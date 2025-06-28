import {BaseInterface} from "./baseInterface.model";

export class SrPCodeStatus implements BaseInterface {
    srPCodeStatusPk?: number;
    statusCode?: string;
    statusDesc?: string;
    businessUnit?: string;
    rstatus?: string;
    revisedBy?: string;
    dateRevised?: Date;
}