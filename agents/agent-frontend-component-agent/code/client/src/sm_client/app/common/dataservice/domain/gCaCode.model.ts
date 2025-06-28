import { BaseInterface } from "./baseInterface.model";

export class GCaCode implements BaseInterface {
    gcaCodePk?: number;
    correctCode?: string;
    correctLongDesc?: string;
    ncTrace?: string;
    caTrace?: string;
    RStatus?: string;
    businessUnit?: string;
    chTrace?: string;
    appliesToFracas?: string;
    appliesToSpr?: string;
    revisedBy?: string;
    dateRevised?: string;
}