import { AcIds } from "../domain/acIds.model";
import { GApprGroups } from "../domain/gApprGroup.model";
import { BaseDTO } from "./baseDTO.model";

export interface ValidationAssignToDataResponseDTO extends BaseDTO {
    appGroup?: GApprGroups;
    id?: AcIds;
}
