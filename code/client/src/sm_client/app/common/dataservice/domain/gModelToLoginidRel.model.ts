import { BaseInterface } from "./baseInterface.model";

export class GModelToLoginidRel implements BaseInterface{
    gModelToLoginidRelPk?: number;
    modelNumber?: string;
    loginid?: string;
    emailRecipient?: string;
    businessUnit?: string;
}