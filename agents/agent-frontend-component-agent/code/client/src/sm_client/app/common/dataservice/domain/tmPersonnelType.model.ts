import { BaseInterface } from "./baseInterface.model";




export interface TmPersonnelType extends BaseInterface {
    tmPersonnelTypePk?: number;
    personnelType?: string;
    businessUnit?: string;
    personnelTypeDesc?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}