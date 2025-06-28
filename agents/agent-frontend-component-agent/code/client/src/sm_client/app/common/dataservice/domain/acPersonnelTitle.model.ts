import { BaseInterface } from "./baseInterface.model";

export class AcPersonnelTitle implements BaseInterface {
    acPersonnelTitlePk?: number;
    personnelTitle?: string;
    personnelTitleDesc?: string;
    businessUnit?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: Date;
}