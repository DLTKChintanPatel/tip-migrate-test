import {BaseInterface} from "./baseInterface.model";

export class CmChangeClassification implements BaseInterface {
    CmChangeClassificationPk?: number;
    changeClassification?: string;
    changeClassificationDesc?: string;
    businessUnit?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}