import { BaseDTO } from '../dto/baseDTO.model';
import { ChIdentification } from '../domain/chIdentification.model';
export interface CHApprovalCommentsResponseDTO extends BaseDTO {
    chRecord?: ChIdentification;
}