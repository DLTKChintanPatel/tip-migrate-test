import { GFactoryCode } from "../domain/gFactoryCode.model";

export interface FactoryCodeUpdateRequestDTO {
    factoryRecord?: GFactoryCode
    isNew?: boolean;
    isReactivating?: boolean;
    businessUnit?: string;
}