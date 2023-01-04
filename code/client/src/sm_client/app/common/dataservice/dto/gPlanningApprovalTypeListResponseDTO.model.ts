import { GPlanningApprovalType } from "../domain/gPlanningApprovalType.model";
import { BaseDTO } from "./baseDTO.model";

export interface GPlanningApprovalTypeListResponseDTO extends BaseDTO{
    approvalList?: GPlanningApprovalType[]
}