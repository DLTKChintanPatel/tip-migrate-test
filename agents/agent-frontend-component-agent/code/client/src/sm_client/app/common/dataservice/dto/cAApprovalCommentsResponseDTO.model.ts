import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
export interface CAApprovalCommentsResponseDTO extends BaseDTO {
    caRecord?: Correct;
}