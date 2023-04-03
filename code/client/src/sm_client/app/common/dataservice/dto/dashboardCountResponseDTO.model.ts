import { BaseDTO } from '../dto/baseDTO.model';
import { DashboardActionCountDTO } from '../dto/dashboardActionCountDTO.model';
import { DashboardApprGrpCountDTO } from '../dto/dashboardApprGrpCountDTO.model';
import { DashboardCallBoardCountDTO } from '../dto/dashboardCallBoardCountDTO.model';
export interface DashboardCountResponseDTO extends BaseDTO {
    dashboardAssignedToCountList?: DashboardActionCountDTO[];
    dashboardApprGroupCountList?: DashboardApprGrpCountDTO[];
    dashboardCallBoardCountList?: DashboardCallBoardCountDTO[];
}