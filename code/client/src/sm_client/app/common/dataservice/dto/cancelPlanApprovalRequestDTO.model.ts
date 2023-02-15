import { BaseDTO } from '../dto/baseDTO.model';
export interface CancelPlanApprovalRequestDTO extends BaseDTO {

     planItem?: string;
     itemValue?: string;
     specInstSn?: number;
     planNumber?: number;
     businessUnit?: string;
     planRevision?: number;
     gPlanningApprovalType?: string;
     revisionForCancelApproval?: string;
}
