import { BaseInterface } from "./baseInterface.model";

export class ChProductGroup implements BaseInterface{
    chProductGroupPk?: number;
    productGroup?: string;
    productGroupDesc?: string;
    rstatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised? !: Date;
}