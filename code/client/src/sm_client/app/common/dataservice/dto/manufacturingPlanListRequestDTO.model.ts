import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ManufacturingPlanListRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
    partNumber?: string;
    partRevision?: string;
    mrbRevision?: string;
    alternate?: string;
    planningApprovalType?: string;
    planApprovalStatus?: string;
    useCase?: string;
}