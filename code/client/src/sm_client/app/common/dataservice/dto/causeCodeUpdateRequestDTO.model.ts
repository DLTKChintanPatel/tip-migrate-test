import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GCauseCodes } from "../domain/gCauseCodes.model";

export interface CauseCodeUpdateRequestDTO extends BaseRequestDTO {
    causeRecord?: GCauseCodes;
    isNew?: boolean;
    isReactivating?: boolean;
}