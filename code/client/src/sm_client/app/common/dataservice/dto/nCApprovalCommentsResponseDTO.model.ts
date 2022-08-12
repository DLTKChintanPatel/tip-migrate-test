import { BaseDTO } from '../dto/baseDTO.model';
import { Nonconform } from '../domain/nonconform.model';
export interface NCApprovalCommentsResponseDTO extends BaseDTO {
    ncRecord?: Nonconform;
}