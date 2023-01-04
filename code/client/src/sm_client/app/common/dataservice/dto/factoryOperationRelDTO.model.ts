import { BaseInterface } from "../domain/baseInterface.model";

export interface FactoryOperationRelDTO extends BaseInterface {
    GFactoryOperationRelPk?: number;
    factoryCode?: string;
    operationCode?: string;
    operationDesc?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}