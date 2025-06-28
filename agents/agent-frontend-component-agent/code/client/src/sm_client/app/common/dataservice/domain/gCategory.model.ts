import { BaseInterface } from "./baseInterface.model";

export class GCategory implements BaseInterface {
    category?: string;
    categoryDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    GCategoryPk?: number;
    revisedBy?: string;
    dateRevised?: string;
    appliesToCa?: string;
    appliesToApq?: string;
    appliesToFme?: string;
    appliesToRsk?: string;
    appliesToCm?: string;
    appliesToSfe?: string;
}