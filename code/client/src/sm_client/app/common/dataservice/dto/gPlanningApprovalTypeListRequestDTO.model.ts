import { TipBooleanType } from "../../../types/tipBasicTypes";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GPlanningApprovalTypeListRequestDTO extends BaseRequestDTO {
    approvalType?: string;
    description?: string;
    approvalGroup?: string;
    requireCompleteCm?: TipBooleanType;
    active?: boolean;
}