import {BaseInterface} from "./baseInterface.model";

export class AcExportClassification implements BaseInterface{
    exportClassification?: string;
    businessUnit?: string;
    exportClassificationDesc?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised? !: Date;
}