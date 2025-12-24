import { BaseRequestDTO } from "./baseRequestDTO.model";
import { FactoryDisposionCommentRelDTO } from "./factoryDisposionCommentRelDTO.model";

export interface FactoryDispositionCommentRelSaveRequestDTO extends BaseRequestDTO {
    gFactoryDispositionRel?: FactoryDisposionCommentRelDTO[];
    factoryCode?: string;
    oldRecordKey?: number;
}