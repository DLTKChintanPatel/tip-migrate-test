import { GPlanningApprovalType } from "../domain/gPlanningApprovalType.model";
import { BaseDTO } from "./baseDTO.model";

export interface SaveUpdateGPlanningApprovalTypeResponseDTO extends BaseDTO {
    gplanningApprovalType?: GPlanningApprovalType;
}