import { GPlanningApprovalType } from "../domain/gPlanningApprovalType.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveUpdateGPlanningApprovalTypeRequestDTO extends BaseRequestDTO {
    approvalType?: GPlanningApprovalType;
    isNew?: boolean;
}