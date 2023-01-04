import { BaseInterface } from "./baseInterface.model";

export interface GFactoryOperationRel extends BaseInterface {
    GFactoryOperationRelPk?: number;
    factoryCode?: string;
    operationCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}