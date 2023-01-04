import { BaseInterface } from "./baseInterface.model";

export class GContractLocationRel implements BaseInterface {
    gcontractLocationRelPk?: number;
    contract?: string;
    locateCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}