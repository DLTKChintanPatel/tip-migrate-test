import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GTaskCode } from "../domain/gTaskCode.model";

export interface SaveOrUpdateDmTaskCodeRequestDTO extends BaseRequestDTO {
    gTaskCode?: GTaskCode,
    taskPlanUpdate?: boolean,
    taskPlanText?: string,
    isNew?: boolean,
    isDeleting?: boolean,
    isReactivating?: boolean
}