import { BaseRequestDTO } from "./baseRequestDTO.model";
import { FactoryDisposionCommentRelDTO } from "./FactoryDisposionCommentRelDTO.model";

export interface FactoryDispositionCommentRelSaveRequestDTO extends BaseRequestDTO {
    gFactoryDispositionRel?: FactoryDisposionCommentRelDTO[];
    factoryCode?: string;
    oldRecordKey?: number;
}