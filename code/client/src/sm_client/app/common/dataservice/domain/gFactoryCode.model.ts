import { BaseInterface } from "./baseInterface.model";

export class GFactoryCode implements BaseInterface {
    gFactoryCodePk?: number;
    factoryCode?: string;
    factoryDesc?: string;
    RStatus?: string;
    appliesToAm?: string;
    appliesToIp?: string;
    appliesToRi?: string;
    appliesToNc?: string;
    appliesToCa?: string;
    businessUnit?: string;
    appliesToDm?: string;
    revisedBy?: string;
    dateRevised?: string;
}