import { BaseRequestDTO } from './baseRequestDTO.model';
import { GCauseCodes } from "../domain/gCauseCodes.model";

export interface CauseCodeListRequestDTO extends BaseRequestDTO {
    causeCodeQuery?: GCauseCodes;
}