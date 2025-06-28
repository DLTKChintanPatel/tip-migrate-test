import { BaseDTO } from '../dto/baseDTO.model';
import { ProjectLoginRelDTO } from '../dto/projectLoginRelDTO.model';
export interface ProjectNcrApprovalDataResponseDTO extends BaseDTO {
    projectNcrApprovalData?: ProjectLoginRelDTO[];
}