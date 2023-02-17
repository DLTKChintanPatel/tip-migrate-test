import { BaseDTO } from '../dto/baseDTO.model';
import { SaveLoginIdSecurityGroupDTO } from '../dto/saveLoginIdSecurityGroupDTO.model';
export interface SaveLoginIdSecurityGroupListResponseDTO extends BaseDTO {
    insertedSecurityGroups?: SaveLoginIdSecurityGroupDTO[];
    updatedSecurityGroups?: SaveLoginIdSecurityGroupDTO[];
}