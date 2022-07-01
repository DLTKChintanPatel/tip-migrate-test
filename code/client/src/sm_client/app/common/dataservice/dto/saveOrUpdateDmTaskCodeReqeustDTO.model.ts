import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GTaskCode } from "../domain/gTaskCode.model";

export interface SaveOrUpdateDmTaskCodeRequestDTO extends BaseRequestDTO {
    gtaskCode?: GTaskCode;
    taskPlanUpdated?: boolean;
    taskPlanText?: string;
    isNew?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
}