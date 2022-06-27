import { ApprGroupsOverviewDTO } from "./apprGroupsOverviewDTO.model";
import { BaseDTO } from "./baseDTO.model";

export interface ApprGroupsOverviewResponseDTO extends BaseDTO {
    approvalGroupRelOverview: ApprGroupsOverviewDTO[];

}