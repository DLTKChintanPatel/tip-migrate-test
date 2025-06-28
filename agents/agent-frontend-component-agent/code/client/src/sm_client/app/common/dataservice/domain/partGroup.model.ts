import { BaseInterface } from "./baseInterface.model";

export interface PartGroup extends BaseInterface {
    GPartGroupPk?: number;
    partGroup?: string;
    partGroupDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}