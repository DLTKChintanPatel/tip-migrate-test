import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface AmObjectiveCommentSaveRequestDTO extends BaseRequestDTO {
    amObjCommentsPk?: number;
    uniquesn?: number;
    shortDesc?: string;
    objCommentMtsn?: number;
    whoModified?: string;
    dateModified?: string;
    memoText?: string;
    commentChanged?: boolean;
    reactivate?: boolean;
}