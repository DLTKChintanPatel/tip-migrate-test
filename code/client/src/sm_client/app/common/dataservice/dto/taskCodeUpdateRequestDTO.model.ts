import { NcTaskCode } from "../domain/ncTaskCode.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface TaskCodeUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    taskRecord?: NcTaskCode;
    memoText?: string;
    textUpdate?: boolean;
    isReactivating?: boolean;
}