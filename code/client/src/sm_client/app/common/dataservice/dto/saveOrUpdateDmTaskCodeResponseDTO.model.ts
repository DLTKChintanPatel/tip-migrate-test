import { BaseDTO } from "./baseDTO.model";
import { GTaskCode } from "../domain/gTaskCode.model";

export interface SaveOrUpdateDmTaskCodeResponseDTO extends BaseDTO {
    gTaskCode?: GTaskCode,
}