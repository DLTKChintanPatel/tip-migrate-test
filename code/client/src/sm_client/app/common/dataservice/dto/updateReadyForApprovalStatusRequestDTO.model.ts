import { BaseDTO } from '../dto/baseDTO.model';
export interface UpdateReadyForApprovalStatusRequestDTO extends BaseDTO {
      specInstSn?: number;
      planItem?: string;
      planNumber?: number;
      businessUnit?: string;
      itemValue?: string;
      gPlanningApprovalType?: string;
      planRevision?: number;
      screenName?: string;
}
