import { BaseInterface } from "./baseInterface.model";

export interface RskPotAreaOfImpact extends BaseInterface {
    rskPotAreaOfImpactPk?: number;
    potAreaOfImpactName?: string;
    businessUnit?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}