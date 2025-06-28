import { GFactoryOperationRel } from "../domain/gFactoryOperationRel.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FactoryOperationRelSaveRequestDTO extends BaseRequestDTO {
    gFactoryOperationRel?: GFactoryOperationRel[];
    factoryCode?: string;
    oldRecordKey?: number;
}