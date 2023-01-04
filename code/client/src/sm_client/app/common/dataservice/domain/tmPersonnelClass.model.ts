import { BaseInterface } from "./baseInterface.model";

export class TmPersonnelClass implements BaseInterface {
    tmPersonnelClassPk?: number;
    personnelClass?: string;
    businessUnit?: string;
    personnelClassDesc?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: any;
}