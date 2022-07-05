import { BaseInterface } from "./baseInterface.model";

export class CaHumanFactorCategory implements BaseInterface{
    caHumanFactorCategoryPk?: number;
    humanFactorCategory?: string;
    humanFactorCategoryDesc?: string;
    RStatus?: string;
    dateRevised?:Date;
    revisedBy?: string;
}