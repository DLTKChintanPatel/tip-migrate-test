import { BaseInterface } from "../domain/baseInterface.model";

export interface NcGeneralFactoryDataDTO extends BaseInterface {
    factoryCode?: string;
    factoryDesc?: string;
    businessUnit?: string;
}