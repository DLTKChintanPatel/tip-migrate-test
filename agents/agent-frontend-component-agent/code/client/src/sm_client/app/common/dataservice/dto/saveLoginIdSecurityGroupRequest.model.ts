import { AcIdSecgrpRel } from '../domain/acIdSecgrpRel.model';
export interface SaveLoginIdSecurityGroupRequest {
    insertedSecurityGroups?: AcIdSecgrpRel[];
    updatedSecurityGroups?: AcIdSecgrpRel[];
    deletedSecurityGroups?: AcIdSecgrpRel[];
}