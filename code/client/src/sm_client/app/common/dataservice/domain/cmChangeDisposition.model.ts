import {BaseInterface} from "./baseInterface.model";

export class CmChangeDisposition implements BaseInterface {
    cmChangeDispositionPk?: number;
    changeDisposition?: string;
    changeDispositionDesc?: string;
    businessUnit?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}