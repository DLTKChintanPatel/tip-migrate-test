import { BaseInterface } from './baseInterface.model';

export class GPartGroup implements BaseInterface {
    gpartGroupPk?: number;
    partGroup?: string;
    partGroupDesc?: string;
    RStatus?: string;
    printGroup?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}